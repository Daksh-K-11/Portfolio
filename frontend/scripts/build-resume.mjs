/**
 * Prints the /resume page to public/Daksh_Khinvasara_Resume.pdf using your installed Chrome/Edge.
 * Usage:  npm run resume:pdf      (builds the site first, then prints)
 * Set CHROME_PATH if your browser lives somewhere unusual.
 */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import puppeteer from "puppeteer-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public", "Daksh_Khinvasara_Resume.pdf");
const PORT = 4317;

const browsers = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);
const executablePath = browsers.find((p) => existsSync(p));
if (!executablePath) {
  console.error("No Chrome/Edge found. Set CHROME_PATH to your browser's executable.");
  process.exit(1);
}

const viteBin = path.join(root, "node_modules", "vite", "bin", "vite.js");
const server = spawn(process.execPath, [viteBin, "preview", "--port", String(PORT), "--strictPort"], { cwd: root, stdio: "ignore" });

const waitFor = async (url, tries = 60) => {
  for (let i = 0; i < tries; i++) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not start on ${url}`);
};

try {
  await waitFor(`http://localhost:${PORT}/`);
  const browser = await puppeteer.launch({ executablePath, headless: true });
  const page = await browser.newPage();
  await page.goto(`http://localhost:${PORT}/resume`, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMediaType("print");

  const overflow = await page.evaluate(() => {
    const el = document.getElementById("resume-sheet");
    return el.scrollHeight - (297 * 96) / 25.4;
  });
  if (overflow > 1) console.warn(`⚠ Resume is ${Math.round(overflow)}px taller than one A4 page; trim content in src/pages/Resume.tsx.`);
  // Spare height the sections share between them (they are spread to fill the page). Aim for a small positive number.
  const slack = await page.evaluate(() => {
    const body = document.getElementById("resume-body");
    if (!body) return null;
    const used = [...body.children].reduce((sum, c) => sum + c.getBoundingClientRect().height, 0);
    return Math.round(body.clientHeight - used);
  });
  if (slack !== null) console.log(`  spare height spread between sections: ${slack}px`);

  await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log(`✓ Wrote ${path.relative(root, out)}`);
} finally {
  server.kill();
}
