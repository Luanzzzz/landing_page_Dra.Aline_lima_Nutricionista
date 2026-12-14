# Dra. Aline Lima — Nutrição Integrativa

Landing page (Vite + React) e API FastAPI para leads e solicitações de consulta.

## Front

```bash
npm ci
cp .env.example .env.local   # opcional: VITE_API_URL
npm run dev
```

Sem `VITE_API_URL`, os formulários abrem o WhatsApp `5511976690933` com a mensagem preenchida.

```bash
npm run typecheck
npm run build
```

## API

Ver `api/README.md` (Docker na VPS, nginx e certbot). Não coloque senhas SMTP no repositório.
