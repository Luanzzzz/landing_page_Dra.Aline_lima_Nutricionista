# API Dra. Aline Lima

FastAPI (Python 3.12) que recebe leads do guia e solicitações de consulta, grava em SQLite e avisa a Dra. por e-mail.

Esta pasta **não** acessa a VPS. Suba o container aí com Docker; o nginx e o HTTPS ficam no host.

## Endpoints

| Método | Caminho | Função |
| --- | --- | --- |
| GET | `/api/health` | Saúde |
| POST | `/api/leads` | Nome, e-mail, telefone, queixa opcional, `consentimento: true` |
| POST | `/api/agendamentos` | Nome, e-mail, telefone, data preferida, período (`manha`/`tarde`), observação, consentimento |

Campo honeypot: `website`. Se vier preenchido, a API responde 200 e **não** grava.

Se o SMTP falhar, o registro permanece no SQLite e o erro vai para o log do container.

## Testes

```bash
cd api
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
pytest
```

## Docker na VPS (Locaweb)

1. Copie a pasta `api/` para a VPS (git pull ou rsync). **Não** copie `.env` com senhas pelo chat.
2. `cp .env.example .env` e preencha SMTP, `NOTIFY_TO`, `ALLOWED_ORIGINS` (domínio real do site na Vercel) e `GUIA_URL`.
3. Na pasta `api/`:

```bash
docker compose up -d --build
curl -s http://127.0.0.1:8000/api/health
```

O SQLite fica no volume `api-data`. Backup: copie `/var/lib/docker/volumes/<projeto>_api-data/_data/app.db`.

## Nginx reverse proxy + HTTPS (certbot)

Exemplo de site no nginx apontando o host da API (troque `api.seudominio.com`):

```nginx
server {
    listen 80;
    server_name api.seudominio.com;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        client_max_body_size 32k;
    }
}
```

Depois, no host:

```bash
sudo apt-get update
sudo apt-get install -y nginx certbot python3-certbot-nginx
sudo ln -s /etc/nginx/sites-available/api-aline /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d api.seudominio.com
```

No front da Vercel, defina `VITE_API_URL=https://api.seudominio.com` (sem barra no final) e faça um novo build. Sem essa variável, os formulários abrem o WhatsApp `5511976690933` com a mensagem preenchida.

## CORS

`ALLOWED_ORIGINS` deve listar só os fronts reais. Origens não listadas são rejeitadas pelo browser.
