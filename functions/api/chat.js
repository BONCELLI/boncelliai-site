// Cloudflare Pages Function: POST /api/chat
// Gatekeeper between the chat bubble and the n8n Chat Trigger. Only requests
// from this site, well formed and below the per-visitor limits, reach n8n.
//
// Secrets (Cloudflare > Pages project > Settings > Variables and Secrets):
//   N8N_CHAT_URL, N8N_CHAT_USER, N8N_CHAT_PASSWORD
const DEFAULT_URL = "https://n8n.boncelliai.com/webhook/boncelli-chat-web/chat";
const MAX_LENGTH = 1000;
const MAX_BODY = 8000;
const TIMEOUT_MS = 55000;
const LIMITS = [
  { name: "minute", seconds: 60, max: 8 },
  { name: "day", seconds: 86400, max: 80 },
];

const reply = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });

// Best-effort counter kept in Cloudflare's local cache (per data center).
// The hard spending cap stays at the AI provider.
async function overLimit(request) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const cache = caches.default;
  const counters = await Promise.all(
    LIMITS.map(async (limit) => {
      const slot = Math.floor(Date.now() / (limit.seconds * 1000));
      const url = new URL(`/__chat-limit/${limit.name}/${slot}/${encodeURIComponent(ip)}`, request.url);
      const key = new Request(url.toString());
      const hit = await cache.match(key);
      return { limit, key, count: hit ? Number(await hit.text()) || 0 : 0 };
    })
  );
  if (counters.some(({ limit, count }) => count >= limit.max)) return true;
  await Promise.all(
    counters.map(({ limit, key, count }) =>
      cache.put(key, new Response(String(count + 1), { headers: { "Cache-Control": `max-age=${limit.seconds}` } }))
    )
  );
  return false;
}

export async function onRequestPost({ request, env }) {
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403, { error: "forbidden" });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, { error: "too_large" });
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, { error: "bad_request" });
  }
  const sessionId = body?.sessionId;
  const chatInput = typeof body?.chatInput === "string" ? body.chatInput.trim() : "";
  if (typeof sessionId !== "string" || !/^[\w-]{8,64}$/.test(sessionId) || !chatInput || chatInput.length > MAX_LENGTH) {
    return reply(400, { error: "bad_request" });
  }

  try {
    if (await overLimit(request)) return reply(429, { error: "rate_limited" });
  } catch (error) {
    console.error("chat limit", error?.message);
  }

  const headers = { "Content-Type": "application/json" };
  if (env.N8N_CHAT_USER && env.N8N_CHAT_PASSWORD) {
    const bytes = new TextEncoder().encode(`${env.N8N_CHAT_USER}:${env.N8N_CHAT_PASSWORD}`);
    headers.Authorization = `Basic ${btoa(String.fromCharCode(...bytes))}`;
  }

  try {
    const response = await fetch(env.N8N_CHAT_URL || DEFAULT_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({ action: "sendMessage", sessionId, chatInput }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`n8n ${response.status}`);
    const data = await response.json();
    const output = data?.output ?? data?.text;
    if (typeof output !== "string" || !output.trim()) throw new Error("empty answer");
    return reply(200, { output });
  } catch (error) {
    console.error("chat upstream", error?.message);
    return reply(502, { error: "unavailable" });
  }
}
