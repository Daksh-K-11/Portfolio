/**
 * Runs after `vite build` (it is part of `npm run build`). Makes the site readable without JavaScript:
 *
 *  - dist/index.html and dist/resume/index.html contain the fully rendered page (not an empty <div id="root">),
 *    with per-page title, description, canonical URL and schema.org JSON-LD.
 *  - dist/llms.txt, llms-full.txt, resume.md and profile.json expose the same content for AI assistants and scripts.
 *  - dist/sitemap.xml gets today's lastmod.
 *
 * Everything comes from src/data/profile.ts, so it never drifts from what visitors see.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrOut = path.join(root, ".ssr");

// 1. Bundle the server entry (same Vite config, so @/ aliases and image imports resolve to the built asset URLs).
await build({
  root,
  logLevel: "warn",
  build: { ssr: "src/entry-server.tsx", outDir: ssrOut, emptyOutDir: true, copyPublicDir: false },
});
const ssr = await import(pathToFileURL(path.join(ssrOut, "entry-server.js")).href);
const { SITE } = ssr;

const template = await readFile(path.join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const pages = [
  {
    url: "/",
    file: "index.html",
    title: "Daksh Khinvasara · AI & Full-Stack Engineer",
    description: null, // keep the one in index.html
  },
  {
    url: "/resume",
    file: "resume/index.html",
    title: "Daksh Khinvasara · Resume",
    description:
      "One-page résumé of Daksh Khinvasara, AI & full-stack engineer and Smart India Hackathon 2024 national winner: experience, client work, projects, achievements and skills.",
  },
];

for (const page of pages) {
  const pageUrl = page.url === "/" ? `${SITE}/` : SITE + page.url;
  const appHtml = ssr.render(page.url);
  if (appHtml.length < 2000) throw new Error(`Prerender of ${page.url} looks empty (${appHtml.length} chars)`);

  let html = template
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    .replace("<!--app-jsonld-->", `<script type="application/ld+json">${JSON.stringify(ssr.jsonLd(pageUrl, page.title)).replace(/</g, "\\u003c")}</script>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${pageUrl}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${pageUrl}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(page.title)}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(page.title)}`);
  if (page.description) {
    html = html
      .replace(/(<meta\s+name="description"\s+content=")[^"]*/, `$1${esc(page.description)}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(page.description)}`)
      .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(page.description)}`);
  }
  if (!html.includes(appHtml.slice(0, 200))) throw new Error(`Could not inject the app into ${page.file}`);

  const out = path.join(dist, page.file);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, html);
  console.log(`✓ prerendered ${page.url.padEnd(8)} → dist/${page.file} (${Math.round(html.length / 1024)} KB)`);
}

// 2. Machine-readable files.
const today = new Date().toISOString().slice(0, 10);
const markdown = ssr.profileMarkdown();
const files = {
  "llms.txt": ssr.llmsTxt(),
  "llms-full.txt": markdown,
  "resume.md": markdown,
  "profile.json": JSON.stringify(ssr.profileJson(), null, 2) + "\n",
  "sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>
  <url><loc>${SITE}/resume</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>${SITE}/resume.md</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.5</priority></url>
  <url><loc>${SITE}/llms.txt</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.5</priority></url>
</urlset>
`,
};
for (const [name, body] of Object.entries(files)) {
  await writeFile(path.join(dist, name), body);
  console.log(`✓ wrote dist/${name} (${Math.round(Buffer.byteLength(body) / 1024) || "<1"} KB)`);
}

await rm(ssrOut, { recursive: true, force: true });
