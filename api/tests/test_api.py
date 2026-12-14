from __future__ import annotations

import importlib
from collections.abc import AsyncGenerator

import pytest
from httpx import ASGITransport, AsyncClient

LEAD = {
    "nome": "Ana Silva",
    "email": "ana@email.com",
    "telefone": "(11) 97669-0933",
    "queixa": "inchaço",
    "consentimento": True,
    "website": "",
}

AGENDAMENTO = {
    "nome": "Ana Silva",
    "email": "ana@email.com",
    "telefone": "11976690933",
    "data_preferida": "2026-12-20",
    "periodo": "manha",
    "observacao": "primeira consulta",
    "consentimento": True,
    "website": "",
}


@pytest.fixture()
async def client(tmp_path, monkeypatch) -> AsyncGenerator[AsyncClient, None]:
    monkeypatch.setenv("DATABASE_PATH", str(tmp_path / "test.db"))
    monkeypatch.setenv("ALLOWED_ORIGINS", "http://test")
    monkeypatch.setenv("GUIA_URL", "https://example.com/guia.pdf")
    monkeypatch.setenv("RATE_LIMIT_REQUESTS", "5")
    monkeypatch.setenv("RATE_LIMIT_WINDOW_SECONDS", "60")
    monkeypatch.delenv("SMTP_HOST", raising=False)
    monkeypatch.delenv("NOTIFY_TO", raising=False)

    from app.config import clear_settings_cache

    clear_settings_cache()
    import app.db as db
    import app.main as main

    importlib.reload(db)
    importlib.reload(main)
    db.init_db()
    main.reset_rate_limit()

    transport = ASGITransport(app=main.app)
    async with AsyncClient(transport=transport, base_url="http://test") as c:
        yield c


async def test_health(client: AsyncClient) -> None:
    r = await client.get("/api/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


async def test_lead_ok_returns_guia_url(client: AsyncClient) -> None:
    r = await client.post("/api/leads", json=LEAD)
    assert r.status_code == 200
    body = r.json()
    assert body["ok"] is True
    assert body["guia_url"] == "https://example.com/guia.pdf"
    from app.db import count_leads

    assert count_leads() == 1


async def test_agendamento_ok(client: AsyncClient) -> None:
    r = await client.post("/api/agendamentos", json=AGENDAMENTO)
    assert r.status_code == 200
    assert r.json()["ok"] is True
    from app.db import count_agendamentos

    assert count_agendamentos() == 1


async def test_validation_rejects_bad_phone(client: AsyncClient) -> None:
    r = await client.post("/api/leads", json={**LEAD, "telefone": "123"})
    assert r.status_code == 422


async def test_validation_rejects_short_name(client: AsyncClient) -> None:
    r = await client.post("/api/leads", json={**LEAD, "nome": "A"})
    assert r.status_code == 422


async def test_consentimento_obrigatorio(client: AsyncClient) -> None:
    r = await client.post("/api/leads", json={**LEAD, "consentimento": False})
    assert r.status_code == 422
    r2 = await client.post("/api/agendamentos", json={**AGENDAMENTO, "consentimento": False})
    assert r2.status_code == 422
    from app.db import count_agendamentos, count_leads

    assert count_leads() == 0
    assert count_agendamentos() == 0


async def test_honeypot_does_not_persist(client: AsyncClient) -> None:
    r = await client.post("/api/leads", json={**LEAD, "website": "http://spam.test"})
    assert r.status_code == 200
    from app.db import count_leads

    assert count_leads() == 0


async def test_rate_limit(client: AsyncClient) -> None:
    codes = [(await client.post("/api/leads", json=LEAD)).status_code for _ in range(6)]
    assert codes[:5] == [200] * 5
    assert codes[5] == 429


async def test_smtp_failure_still_saves(client: AsyncClient, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("SMTP_HOST", "smtp.invalid")
    monkeypatch.setenv("SMTP_PORT", "587")
    monkeypatch.setenv("NOTIFY_TO", "dra@example.com")
    from app.config import clear_settings_cache

    clear_settings_cache()

    def boom(*_a, **_k):
        raise OSError("smtp down")

    monkeypatch.setattr("app.mail.notify", boom)
    r = await client.post("/api/leads", json=LEAD)
    assert r.status_code == 200
    from app.db import count_leads

    assert count_leads() == 1
