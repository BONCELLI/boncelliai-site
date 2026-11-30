import { siteConfig } from "../siteConfig.js";

export const MAX_LENGTH = 1000;
const TIMEOUT_MS = 60000;
const STORAGE_KEY = "boncelliai-chat";

const newId = () =>
  window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const newSession = () => ({ id: newId(), messages: [] });

// The conversation follows the visitor from page to page, for this tab only.
export function loadSession() {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY));
    if (typeof saved?.id === "string" && Array.isArray(saved.messages)) {
      const messages = saved.messages.filter((msg) => typeof msg?.text === "string");
      return { id: saved.id, messages };
    }
  } catch {
    // Storage blocked or corrupted: start fresh.
  }
  return newSession();
}

export function saveSession(session) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Non-critical.
  }
}

// n8n Chat Trigger contract: same request as the official @n8n/chat widget.
export async function askAgent(sessionId, chatInput, signal) {
  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, TIMEOUT_MS);
  signal.addEventListener("abort", abort);
  try {
    const response = await fetch(siteConfig.chatWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "sendMessage", sessionId, chatInput }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Chat webhook: ${response.status}`);
    const data = await response.json();
    const text = data?.output ?? data?.text;
    if (typeof text !== "string" || !text.trim()) throw new Error("Chat webhook: empty answer");
    return text.trim();
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", abort);
  }
}
