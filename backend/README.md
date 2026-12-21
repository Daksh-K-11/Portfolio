# Portfolio API (FastAPI)

Backend for [dakshk.tech](https://dakshk.tech). The site in [`../frontend`](../frontend) calls it for two things:

| Method & path | What it does |
| --- | --- |
| `POST /api/contact` | Validates the contact form, emails the message to you (Reply goes straight to the sender) and sends the visitor a short "got your message" reply. Spam protection: hidden honeypot field, a time trap (forms submitted in under 3 s are dropped silently), 5 messages per IP per 15 min, header-injection checks, HTML escaping. |
| `GET /api/github` | Public GitHub stats and recently pushed repos for the "More on GitHub" card. Cached for an hour; serves the last good copy if GitHub is down. |
| `GET /api/health` | Liveness check: uptime and which mail provider is active. |
| `GET /docs` | Interactive API docs (Swagger UI). |

Errors always look like `{"ok": false, "error": {"code": "...", "message": "...", "fields": {...}}}`; the frontend shows
`fields` next to the matching inputs.

## Run locally

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate            # macOS/Linux: source .venv/bin/activate
pip install -r requirements-dev.txt
cp .env.example .env              # MAIL_PROVIDER=console prints emails to the terminal instead of sending
uvicorn app.main:app --reload --port 8000
```

Then run the frontend (`cd frontend && npm run dev`): Vite forwards `/api/*` to port 8000, so the contact form works
locally with no extra setup. Tests and lint: `pytest` and `ruff check .`

## Configuration

All settings are environment variables; see [`.env.example`](.env.example) for the full list. The important ones:

| Variable | Notes |
| --- | --- |
| `ALLOWED_ORIGINS` | Comma-separated sites allowed to call the API, e.g. `https://dakshk.tech,https://www.dakshk.tech` |
| `MAIL_PROVIDER` | `smtp`, `resend` or `console`. Picked automatically from the other settings if omitted |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | Gmail: `smtp.gmail.com`, `465`, your address, and a 16-character **App Password** (Google Account → Security → 2-Step Verification → App passwords) |
| `MAIL_FROM` | Sender address. With Gmail it must equal `SMTP_USER` |
| `TRUST_PROXY` | `true` on Cloud Run, so rate limits see the visitor's IP |
| `NOTIFY_WEBHOOK_URL` | Optional Discord/Slack webhook for an instant phone ping |
| `GITHUB_TOKEN` | Optional token with no scopes; raises GitHub's limit from 60 to 5,000 requests/hour |

## Deploy to Google Cloud Run (from the Cloud console)

Everything below is done in the browser at [console.cloud.google.com](https://console.cloud.google.com); no Cloud Shell or
CLI needed. Once set up, every push to `main` that touches `backend/` redeploys the API automatically.

### 1. Project and billing (once)
1. Top bar → project picker → **New project** (e.g. `dakshk-portfolio`) → **Create**, then select it.
2. **Billing** → link a billing account. Cloud Run's free tier covers a portfolio, but billing must be enabled.

### 2. Store the Gmail App Password as a secret (once)
1. Create the password: Google Account → **Security** → **2-Step Verification** (turn on) → **App passwords** → create one
   named "Portfolio API" and copy the 16 characters.
2. Cloud console → search **Secret Manager** → **Enable** (if asked) → **Create secret**.
3. Name `smtp-pass`, paste the App Password into **Secret value** (no spaces) → **Create secret**.

### 3. Create the Cloud Run service, connected to GitHub
1. Search **Cloud Run** → **Deploy container** (or **Create service**).
2. Choose **Continuously deploy from a repository (source or function)** → **Set up with Cloud Build**.
   Enable the APIs it asks for.
3. **Repository provider:** GitHub → **Authenticate** → install the *Google Cloud Build* GitHub app on
   `Daksh-K-11/Portfolio` (only that repo is enough) → select the repo → **Next**.
4. **Build configuration:**
   - Branch: `^main$`
   - Build type: **Dockerfile**
   - Source location: `/backend/Dockerfile`
   - **Save**.
5. **Service settings** (same page):
   - Service name: `portfolio-api`
   - Region: `asia-south1 (Mumbai)`, the closest to Chennai
   - Authentication: **Allow public access** ("Allow unauthenticated invocations" in older layouts). The website calls it from browsers.
   - Billing: **Request-based**
   - Service scaling / Autoscaling: **Minimum instances 0**, **Maximum instances 2**
   - Ingress: **All**
6. Expand **Containers, Volumes, Networking, Security**:
   - **Settings** tab: Container port `8080`, Memory `512 MiB`, CPU `1`.
   - **Variables & Secrets** tab → **Add variable** for each row of [`cloudrun.env.yaml`](cloudrun.env.yaml):

     | Name | Value |
     | --- | --- |
     | `ENVIRONMENT` | `production` |
     | `TRUST_PROXY` | `true` |
     | `ALLOWED_ORIGINS` | `https://dakshk.tech,https://www.dakshk.tech` (add your `*.netlify.app` address if you use it) |
     | `CONTACT_TO` | `khinvasara.daksh@gmail.com` |
     | `MAIL_FROM_NAME` | `Daksh Khinvasara` |
     | `MAIL_PROVIDER` | `smtp` |
     | `SMTP_HOST` | `smtp.gmail.com` |
     | `SMTP_PORT` | `465` |
     | `SMTP_USER` | `khinvasara.daksh@gmail.com` |
     | `MAIL_FROM` | `khinvasara.daksh@gmail.com` |
     | `SEND_AUTO_REPLY` | `true` |
     | `GITHUB_USERNAME` | `Daksh-K-11` |

   - Same tab, **Secrets exposed as environment variables** → **Reference a secret**: Name `SMTP_PASS`,
     Secret `smtp-pass`, Version `latest`. If it warns that the service account lacks access, click **Grant**.
7. **Create**. The first build takes about 3–5 minutes; watch it under **Cloud Build → History**.

### 4. Check it and connect the website
1. Cloud Run → `portfolio-api` → copy the **URL** at the top (like `https://portfolio-api-xxxxxxxxxx.asia-south1.run.app`).
2. Open `<URL>/api/health` in a browser: you should see `{"ok":true,...,"mailProvider":"smtp"}`.
   `<URL>/docs` shows the interactive API docs.
3. Put the URL in Netlify as `VITE_API_URL` and redeploy the site (see the root [README](../README.md#frontend--netlify-changes-needed-after-this-restructure)).
4. Send yourself a test message from the live contact form.

### Later changes
- **Code:** just push to `main`. Cloud Build rebuilds and redeploys. To skip redeploys on frontend-only commits:
  Cloud Build → **Triggers** → the trigger Cloud Run created → **Edit** → *Included files filter* `backend/**` → **Save**.
- **Settings:** Cloud Run → `portfolio-api` → **Edit & deploy new revision** → **Variables & Secrets** → change → **Deploy**.
- **Logs** (each contact message and any delivery error): Cloud Run → `portfolio-api` → **Logs**.
- **Optional extras:** add `GITHUB_TOKEN` or `NOTIFY_WEBHOOK_URL` as new secrets in Secret Manager and reference
  them the same way as `SMTP_PASS`.

Good to know:
- With minimum instances at 0 it costs nothing when idle. The first request after a quiet period takes a second or two
  while an instance starts, and the contact form waits for it. Set minimum instances to 1 for no cold starts, at a small monthly cost.
- Maximum instances 2 keeps the per-instance rate limit meaningful and caps cost.
- Cloud Run allows outbound SMTP on ports 465/587 (only port 25 is blocked), so Gmail works as-is.

### Troubleshooting
Open `<URL>/api/health` first. It should say `"mailProvider":"smtp"`.
- **`"mailProvider":"console"`**: the service is still on its defaults, so no variables were applied. Add them (step 3.6) with
  **Edit & deploy new revision** and press **Deploy**. Saving without deploying a new revision changes nothing.
- **Contact form gets 400 and the browser console shows a CORS error** ("Disallowed CORS origin" in the Network tab):
  the site's exact address (`https://dakshk.tech`, no trailing slash) is missing from `ALLOWED_ORIGINS`.
- **502 "couldn't be delivered"**: Gmail rejected the login. Check `SMTP_USER` and that `smtp-pass` holds an App Password
  (not your normal password). Cloud Run → **Logs** shows the exact error.
- **Logs show a warning at startup** about `ALLOWED_ORIGINS` or `MAIL_PROVIDER`: same fixes as above.

<details><summary>Prefer the command line? (optional)</summary>

```bash
gcloud run deploy portfolio-api --source backend --region asia-south1 --allow-unauthenticated \
  --env-vars-file backend/cloudrun.env.yaml --set-secrets SMTP_PASS=smtp-pass:latest \
  --min-instances 0 --max-instances 2 --memory 512Mi
```
</details>
