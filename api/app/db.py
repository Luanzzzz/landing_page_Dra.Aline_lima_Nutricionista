import sqlite3
from datetime import datetime, timezone
from pathlib import Path

from app.config import get_settings


def db_path() -> Path:
    path = Path(get_settings().database_path)
    path.parent.mkdir(parents=True, exist_ok=True)
    return path


def connect() -> sqlite3.Connection:
    conn = sqlite3.connect(db_path())
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with connect() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS leads (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                email TEXT,
                telefone TEXT NOT NULL,
                queixa TEXT,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS agendamentos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                email TEXT,
                telefone TEXT NOT NULL,
                data_preferida TEXT NOT NULL,
                periodo TEXT NOT NULL,
                observacao TEXT,
                created_at TEXT NOT NULL
            );
            """
        )


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def insert_lead(nome: str, email: str | None, telefone: str, queixa: str | None) -> int:
    with connect() as conn:
        cur = conn.execute(
            "INSERT INTO leads (nome, email, telefone, queixa, created_at) VALUES (?, ?, ?, ?, ?)",
            (nome, email, telefone, queixa, now_iso()),
        )
        return int(cur.lastrowid)


def insert_agendamento(
    nome: str,
    email: str | None,
    telefone: str,
    data_preferida: str,
    periodo: str,
    observacao: str | None,
) -> int:
    with connect() as conn:
        cur = conn.execute(
            """
            INSERT INTO agendamentos
                (nome, email, telefone, data_preferida, periodo, observacao, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (nome, email, telefone, data_preferida, periodo, observacao, now_iso()),
        )
        return int(cur.lastrowid)


def count_leads() -> int:
    with connect() as conn:
        row = conn.execute("SELECT COUNT(*) AS n FROM leads").fetchone()
        return int(row["n"])


def count_agendamentos() -> int:
    with connect() as conn:
        row = conn.execute("SELECT COUNT(*) AS n FROM agendamentos").fetchone()
        return int(row["n"])
