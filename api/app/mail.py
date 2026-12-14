import logging
import smtplib
from email.message import EmailMessage

from app.config import get_settings

logger = logging.getLogger("api.mail")


def notify(subject: str, body: str) -> None:
    settings = get_settings()
    if not settings.smtp_host or not settings.notify_to:
        logger.info("SMTP não configurado; notificação omitida (%s)", subject)
        return

    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = settings.smtp_from or settings.smtp_user or "noreply@localhost"
    msg["To"] = settings.notify_to
    msg.set_content(body)

    with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=10) as smtp:
        smtp.starttls()
        if settings.smtp_user:
            smtp.login(settings.smtp_user, settings.smtp_pass)
        smtp.send_message(msg)


def try_notify(subject: str, body: str) -> None:
    try:
        notify(subject, body)
    except Exception:
        logger.exception("Falha ao enviar e-mail de notificação: %s", subject)
