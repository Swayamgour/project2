import { endpoints } from "./endpoints";
import { API_URL } from "./site";

/**
 * Server-side GET against the JJC backend (Server Components / generateMetadata /
 * generateStaticParams). Responses are cached by Next (ISR) and identical calls in
 * the same render pass (generateMetadata + page) are de-duplicated automatically.
 *
 * Never throws:
 *   { status: 200, data }  -> ok
 *   { status: 404, data: null } -> caller should notFound()
 *   { status: 0 | 5xx, data: null } -> API unreachable; page falls back to client-side RTK Query
 */
export async function fetchApi(name, arg, { revalidate = 600 } = {}) {
  const buildPath = endpoints[name];
  if (!buildPath) throw new Error(`Unknown endpoint: ${name}`);

  try {
    const res = await fetch(`${API_URL}${buildPath(arg)}`, {
      headers: { Accept: "application/json" },
      next: { revalidate },
    });
    if (!res.ok) return { status: res.status, data: null };
    return { status: res.status, data: await res.json() };
  } catch {
    return { status: 0, data: null };
  }
}

/**
 * Call after fetchApi() in pages/layouts that pre-seed data.
 *
 * Falls back gracefully (logs warning without throwing) when the upstream API is
 * unreachable (status 0) or during production builds / local dev so pages fall back
 * to client-side RTK Query instead of returning HTTP 500.
 */
export function assertUpstream(res, { allow404 = false } = {}) {
  if (res?.data != null) return;
  if (res?.status === 404 && allow404) return;
  if (process.env.NEXT_PHASE === "phase-production-build") return;
  if (res?.status === 0 || process.env.NODE_ENV !== "production") {
    console.warn(`Upstream API unavailable (status ${res?.status ?? 0}); falling back to client fetch.`);
    return;
  }
  console.warn(`Upstream API returned status ${res?.status}; rendering without preloaded SSR data.`);
}
