# dakshk.tech: Daksh Khinvasara's portfolio

```
Portfolio/
├── frontend/          React 18 + TypeScript + Vite + Tailwind site and the one-page résumé   → Netlify
├── backend/           FastAPI service: contact form email + live GitHub stats              → Google Cloud Run
├── netlify.toml       Netlify build config (builds ./frontend)
└── .github/workflows/ CI: lints/builds the frontend, lints/tests the backend and builds its Docker image
```

The two halves only talk over HTTP: the site calls `VITE_API_URL` + `/api/...`.

## Edit your content in one place
Everything on the site (bio, stats, experience, client work, projects, awards, skills, testimonials) lives in
[`frontend/src/data/profile.ts`](frontend/src/data/profile.ts). The `/resume` page reads from it too; its condensed,
one-page bullets are at the top of [`frontend/src/pages/Resume.tsx`](frontend/src/pages/Resume.tsx).

After changing anything on the résumé, regenerate the PDF (uses your installed Chrome/Edge):
```bash
cd frontend
npm run resume:pdf     # → frontend/public/Daksh_Khinvasara_Resume.pdf; warns if it no longer fits one A4 page
```

## Run locally
```bash
# API on http://localhost:8000 (docs at /docs)
cd backend
python -m venv .venv && .venv\Scripts\activate && pip install -r requirements-dev.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000

# Site on http://localhost:8080 (second terminal)
cd frontend
npm install
npm run dev
```
Vite forwards `/api/*` to port 8000, so the contact form works locally without setting `VITE_API_URL`.

## Deploy

### Backend → Google Cloud Run
Done entirely from the Google Cloud console, connected to this GitHub repo so pushes redeploy it. Step-by-step:
[`backend/README.md`](backend/README.md#deploy-to-google-cloud-run-from-the-cloud-console).

### Frontend → Netlify (changes needed after this restructure)
1. **Build settings** (Site configuration → Build & deploy → Build settings): Base directory `frontend`,
   Build command `npm run build`, Publish directory `frontend/dist`. `netlify.toml` already says this, but if the UI
   has older values filled in, update them to match.
2. **Environment variable** (Site configuration → Environment variables): `VITE_API_URL` = your Cloud Run URL,
   e.g. `https://portfolio-api-xxxxxxxxxx.asia-south1.run.app` (no trailing slash).
3. **Redeploy** (Deploys → Trigger deploy → Clear cache and deploy site). `VITE_API_URL` is baked in at build time.
4. Make sure every address the site is served from (custom domain, `www`, and the `*.netlify.app` address if you use
   it) is listed in the API's `ALLOWED_ORIGINS` variable (Cloud Run → `portfolio-api` → Edit & deploy new revision → Variables & Secrets).

## Readable by bots, AI assistants and scripts
`npm run build` runs [`frontend/scripts/prerender.mjs`](frontend/scripts/prerender.mjs) after Vite. It renders `/` and `/resume` to full HTML
(crawlers and link previews that don't run JavaScript see every section) and generates, from `profile.ts`:

| URL | For |
| --- | --- |
| `/llms.txt` | AI assistants ([llmstxt.org](https://llmstxt.org)): a short guide with links |
| `/llms-full.txt`, `/resume.md` | the complete profile as markdown |
| `/profile.json` | scripts and tools: experience, clients, projects, skills, achievements (CORS open) |
| `/sitemap.xml` | search engines, with today's date |

Every page also carries schema.org JSON-LD (Person, ProfilePage, each project). `robots.txt` welcomes search and AI crawlers by name.

## Nice touches worth knowing
- `Ctrl/⌘ + K` opens a command palette (jump to sections/projects, copy email, download résumé, switch theme).
- Light/dark themes, reduced-motion support, skip link, focus management in the form.
- SEO: canonical URL, Open Graph/Twitter cards, JSON-LD `Person` schema, sitemap.
- Live GitHub stats and "recently pushed" repos from the API; static fallbacks while it's unavailable.
- If the API can't be reached, the contact form falls back to opening the visitor's email app with the message filled in.
