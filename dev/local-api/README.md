# Local forms API (for testing before going live)

Runs the website's form API (`public/mail/send.php`) on this computer with a mock Odoo,
so the contact, career and newsletter forms can be tested in Postman without sending real
emails or touching the live site.

| Service | URL | What it is |
|---|---|---|
| Forms API | `http://localhost:8080/mail/send.php` | The real `send.php` on PHP 8.3 (Docker) |
| Mock Odoo | `http://localhost:8070/web/hook/<form>` | Saves every webhook it receives |

Locally, emails are not sent. They are written to `dev/local-api/logs/mail.log`.
Each JSON the "Odoo" receives is saved in `dev/local-api/received/`.

## Start

Docker Desktop must be running. From the project folder (`D:\Dolmen-group`), in PowerShell:

```powershell
docker run -d --name dolmen-local-api -p 8080:8080 --add-host host.docker.internal:host-gateway `
  -v "${PWD}\public:/site:ro" `
  -v "${PWD}\dev\local-api\config.local.php:/cfg/config.local.php:ro" `
  -v "${PWD}\dev\local-api\logs:/logs" `
  php:8.3-cli-alpine sh -c "mkdir -p /app && cp -r /site/. /app/ && cp /cfg/config.local.php /app/mail/config.local.php && php -d upload_max_filesize=6M -d post_max_size=8M -d display_errors=0 -d log_errors=1 -S 0.0.0.0:8080 -t /app"

node dev/local-api/mock-odoo.js
```

To use the forms on the local site (`npm run dev`, port 3000), create `.env.development.local`
in the project folder with this line, then restart `npm run dev`. `next dev` can't run PHP, and
`next build` ignores this file, so the live site keeps using `/mail/send.php`:

```
NEXT_PUBLIC_MAIL_ENDPOINT=http://localhost:8080/mail/send.php
```

The container copies `public/` when it starts. After changing `send.php`, restart it:
`docker restart dolmen-local-api`.

## Test

- **Postman:** import `docs/odoo/Dolmen-Forms-Odoo.postman_collection.json` and the environment
  `docs/odoo/Dolmen-Local.postman_environment.json`, then select **Dolmen – Local**.
  `dry_run = 1` only returns the Odoo JSON; `dry_run = 0` runs the full flow (email to the log
  file, JSON to the mock Odoo).
- **Automatic:** `node dev/local-api/test-forms.js` runs 21 checks: all three forms, validation,
  every Odoo field, the CV file and the duplicate guard.
- **Server log** (shows Odoo errors): `docker logs dolmen-local-api`

## Stop

```powershell
docker rm -f dolmen-local-api
```

Then stop `mock-odoo.js` with Ctrl+C.

## Why the local config is here

`config.local.php` turns emails into a log file and points the webhooks at the mock Odoo.
It is kept outside `public/` on purpose: anything in `public/` is copied into the build and
uploaded, and this file must never reach the live server.
