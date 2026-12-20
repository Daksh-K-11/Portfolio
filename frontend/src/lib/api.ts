/**
 * Base URL of the portfolio API (the FastAPI service in ../backend, deployed on Cloud Run).
 * Set VITE_API_URL at build time (Netlify env var), e.g. https://portfolio-api-xxxxx-el.a.run.app.
 * Leave empty in local dev: Vite proxies /api to http://localhost:8000.
 */
export const API_BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

export type ApiError = { code: string; message: string; fields?: Record<string, string> };

export async function postJson<T>(path: string, body: unknown, timeoutMs = 20_000): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.ok === false) {
    const err: ApiError = data?.error ?? { code: `http_${res.status}`, message: "Request failed" };
    throw err;
  }
  return data as T;
}

export async function getJson<T>(path: string, timeoutMs = 10_000): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return res.json() as Promise<T>;
}
