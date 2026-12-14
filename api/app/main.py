from __future__ import annotations

import logging
import time
from collections import defaultdict, deque
from contextlib import asynccontextmanager
from typing import Any, AsyncIterator

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import get_settings
from app.db import init_db, insert_agendamento, insert_lead
from app.mail import try_notify
from app.schemas import AgendamentoIn, LeadIn

logger = logging.getLogger("api")
logging.basicConfig(level=logging.INFO)

_hits: dict[str, deque[float]] = defaultdict(deque)


def reset_rate_limit() -> None:
    _hits.clear()


def client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


def check_rate_limit(ip: str) -> None:
    settings = get_settings()
    now = time.monotonic()
    window = settings.rate_limit_window_seconds
    bucket = _hits[ip]
    while bucket and now - bucket[0] > window:
        bucket.popleft()
    if len(bucket) >= settings.rate_limit_requests:
        raise HTTPException(status_code=429, detail="Muitas tentativas. Tente novamente em instantes.")
    bucket.append(now)


def honeypot_hit(website: str) -> bool:
    return bool(website and website.strip())


@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncIterator[None]:
    init_db()
    yield


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(title="API Dra. Aline Lima", version="1.0.0", lifespan=lifespan)

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.origins_list(),
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type"],
    )

    @app.middleware("http")
    async def limit_body_size(request: Request, call_next):  # type: ignore[no-untyped-def]
        header = request.headers.get("content-length")
        if header:
            try:
                size = int(header)
            except ValueError:
                size = 0
            if size > get_settings().max_body_bytes:
                return JSONResponse({"detail": "Payload grande demais"}, status_code=413)
        return await call_next(request)

    @app.get("/api/health")
    def health() -> dict[str, str]:
        return {"status": "ok"}

    @app.post("/api/leads")
    def create_lead(payload: LeadIn, request: Request) -> dict[str, Any]:
        check_rate_limit(client_ip(request))
        cfg = get_settings()
        if honeypot_hit(payload.website):
            logger.info("Honeypot acionado em /api/leads")
            return {"ok": True, "guia_url": cfg.guia_url or None}
        lead_id = insert_lead(payload.nome, payload.email, payload.telefone, payload.queixa)
        try_notify(
            subject="Novo lead — guia saúde intestinal",
            body=(
                f"Nome: {payload.nome}\n"
                f"Telefone: {payload.telefone}\n"
                f"E-mail: {payload.email or '—'}\n"
                f"Queixa: {payload.queixa or '—'}\n"
                f"ID: {lead_id}\n"
            ),
        )
        return {"ok": True, "id": lead_id, "guia_url": cfg.guia_url or None}

    @app.post("/api/agendamentos")
    def create_agendamento(payload: AgendamentoIn, request: Request) -> dict[str, Any]:
        check_rate_limit(client_ip(request))
        if honeypot_hit(payload.website):
            logger.info("Honeypot acionado em /api/agendamentos")
            return {"ok": True}
        ag_id = insert_agendamento(
            payload.nome,
            payload.email,
            payload.telefone,
            payload.data_preferida.isoformat(),
            payload.periodo,
            payload.observacao,
        )
        periodo_label = "manhã" if payload.periodo == "manha" else "tarde"
        try_notify(
            subject="Nova solicitação de consulta",
            body=(
                f"Nome: {payload.nome}\n"
                f"Telefone: {payload.telefone}\n"
                f"E-mail: {payload.email or '—'}\n"
                f"Data preferida: {payload.data_preferida.isoformat()}\n"
                f"Período: {periodo_label}\n"
                f"Observação: {payload.observacao or '—'}\n"
                f"ID: {ag_id}\n"
            ),
        )
        return {"ok": True, "id": ag_id}

    return app


app = create_app()
