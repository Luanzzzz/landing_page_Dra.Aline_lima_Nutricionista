import re
from datetime import date
from typing import Literal

from pydantic import BaseModel, EmailStr, Field, field_validator

MOBILE_RE = re.compile(r"^[1-9]\d9\d{8}$")
LANDLINE_RE = re.compile(r"^[1-9]\d[2-5]\d{7}$")


def normalize_br_phone(value: str) -> str:
    digits = re.sub(r"\D", "", value)
    if digits.startswith("55") and len(digits) in (12, 13):
        digits = digits[2:]
    if MOBILE_RE.fullmatch(digits) or LANDLINE_RE.fullmatch(digits):
        return digits
    raise ValueError("Telefone brasileiro inválido")


def require_consent(v: bool) -> bool:
    if v is not True:
        raise ValueError("Consentimento é obrigatório")
    return v


class LeadIn(BaseModel):
    nome: str = Field(min_length=2, max_length=120)
    email: EmailStr | None = None
    telefone: str
    queixa: str | None = Field(default=None, max_length=500)
    consentimento: bool
    website: str = ""

    @field_validator("nome")
    @classmethod
    def strip_nome(cls, v: str) -> str:
        return v.strip()

    @field_validator("telefone")
    @classmethod
    def valid_phone(cls, v: str) -> str:
        return normalize_br_phone(v)

    @field_validator("consentimento")
    @classmethod
    def must_consent(cls, v: bool) -> bool:
        return require_consent(v)


class AgendamentoIn(BaseModel):
    nome: str = Field(min_length=2, max_length=120)
    email: EmailStr | None = None
    telefone: str
    data_preferida: date
    periodo: Literal["manha", "tarde"]
    observacao: str | None = Field(default=None, max_length=1000)
    consentimento: bool
    website: str = ""

    @field_validator("nome")
    @classmethod
    def strip_nome(cls, v: str) -> str:
        return v.strip()

    @field_validator("telefone")
    @classmethod
    def valid_phone(cls, v: str) -> str:
        return normalize_br_phone(v)

    @field_validator("consentimento")
    @classmethod
    def must_consent(cls, v: bool) -> bool:
        return require_consent(v)
