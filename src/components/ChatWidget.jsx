import { useEffect, useRef, useState } from "react";
import { MessageCircle, RotateCcw, Send, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { siteConfig } from "../siteConfig.js";
import { MAX_LENGTH, askAgent, loadSession, newSession, saveSession } from "../lib/chat.js";
import { LogoMark } from "./Logo.jsx";

const INLINE = /(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>)]*[^\s<>).,;:!?]|[\w.+-]+@[\w-]+\.[\w.-]*\w)/g;
const LINK = "font-medium text-accent-soft underline underline-offset-2";

// Small, safe subset of Markdown (bold + links) built as React nodes: the
// agent's answer is never injected as HTML.
function inline(text) {
  return text.split(INLINE).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    const md = part.match(/^\[(.+)\]\((.+)\)$/);
    const href = md ? md[2] : part.startsWith("http") ? part : `mailto:${part}`;
    return (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
        {md ? md[1] : part}
      </a>
    );
  });
}

function Answer({ text }) {
  const clean = text.replace(/^#{1,6}\s+/gm, "").replace(/^[-*]\s+/gm, "• ").replace(/\n{3,}/g, "\n\n");
  return <span className="whitespace-pre-line">{inline(clean)}</span>;
}

function Bubble({ role, children }) {
  const mine = role === "user";
  return (
    <div className={`flex motion-safe:animate-rise-in ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[86%] break-words rounded-2xl px-4 py-2.5 text-[0.92rem] leading-relaxed ${
          mine ? "whitespace-pre-line rounded-br-md bg-accent text-white" : "rounded-bl-md border border-white/10 bg-white/[0.06] text-navy-100"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

// Chat bubble + window connected to the n8n chat agent (siteConfig.chatWebhookUrl).
export default function ChatWidget() {
  const { t, path } = useLanguage();
  const c = t.chat;
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(null); // browser-only, created on first open
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const logRef = useRef(null);
  const request = useRef(null);
  const messages = session?.messages ?? [];

  useEffect(() => () => request.current?.abort(), []);

  // Keep the latest message in view: start of an answer, end otherwise.
  useEffect(() => {
    const log = logRef.current;
    if (!open || !log) return;
    const last = log.querySelector("[data-last]");
    const isAnswer = !busy && !failed && messages[messages.length - 1]?.role === "bot";
    log.scrollTop = isAnswer && last ? last.offsetTop - 16 : log.scrollHeight;
  }, [open, session, busy, failed]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const show = () => {
    setSession((current) => current ?? loadSession());
    setOpen(true);
  };

  const hide = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };

  const update = (next) => {
    setSession(next);
    saveSession(next);
  };

  const restart = () => {
    request.current?.abort();
    request.current = null;
    setBusy(false);
    setFailed(false);
    update(newSession());
    inputRef.current?.focus();
  };

  const send = async (raw) => {
    const text = raw.trim().slice(0, MAX_LENGTH);
    if (!text || busy || !session) return;
    const asked = { ...session, messages: [...session.messages, { role: "user", text }] };
    const controller = new AbortController();
    request.current = controller;
    setDraft("");
    setFailed(false);
    setBusy(true);
    update(asked);
    try {
      const answer = await askAgent(session.id, text, controller.signal);
      if (request.current === controller) update({ ...asked, messages: [...asked.messages, { role: "bot", text: answer }] });
    } catch {
      // A restarted or closed conversation is not an error worth showing.
      if (request.current === controller && !controller.signal.aborted) {
        setFailed(true);
        setDraft(text);
        update(session);
      }
    } finally {
      if (request.current === controller) setBusy(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(draft);
    }
  };

  if (!siteConfig.chatWebhookUrl) return null;

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        onClick={open ? hide : show}
        aria-label={open ? c.close : c.open}
        aria-expanded={open}
        className={`group fixed bottom-[calc(6.75rem+env(safe-area-inset-bottom))] right-4 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-accent text-white shadow-glow transition-[transform,background-color] duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-accent-dark lg:bottom-6 lg:right-6`}
      >
        {open ? <X size={24} aria-hidden="true" /> : <MessageCircle size={24} aria-hidden="true" />}
        {!open && (
          <span aria-hidden="true" className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-signal" />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={c.log}
          onKeyDown={(e) => e.key === "Escape" && hide()}
          className="on-dark fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] top-3 z-[60] flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-navy-900 text-white shadow-glow motion-safe:animate-rise-in sm:inset-x-auto sm:right-4 sm:top-auto sm:h-[min(38rem,calc(100dvh-11rem))] sm:w-[24.5rem] sm:bottom-40 lg:bottom-24 lg:right-6 lg:h-[min(38rem,calc(100dvh-8rem))]"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-glow opacity-70" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid bg-[size:28px_28px] [mask-image:linear-gradient(black,transparent_45%)]" />

          <header className="relative flex items-center gap-3 border-b border-white/10 px-5 py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.08]">
              <LogoMark className="h-6 w-6 text-paper" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 font-heading font-semibold">
                {c.title}
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal" />
              </p>
              <p className="text-xs text-navy-300">{c.subtitle}</p>
            </div>
            {[
              { label: c.restart, Icon: RotateCcw, action: restart },
              { label: c.close, Icon: X, action: hide },
            ].map(({ label, Icon, action }) => (
              <button
                key={label}
                type="button"
                onClick={action}
                aria-label={label}
                title={label}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-navy-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon size={18} aria-hidden="true" />
              </button>
            ))}
          </header>

          <div ref={logRef} role="log" aria-live="polite" aria-label={c.log} tabIndex={0} className="relative flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5">
            {c.welcome.map((text) => (
              <Bubble key={text} role="bot">{text}</Bubble>
            ))}
            {messages.map((msg, i) => (
              <div key={i} data-last={i === messages.length - 1 ? "" : undefined}>
                <Bubble role={msg.role}>{msg.role === "user" ? msg.text : <Answer text={msg.text} />}</Bubble>
              </div>
            ))}
            {messages.length === 0 && !failed && (
              <div className="flex flex-col items-start gap-2 pt-2">
                {c.suggestions.map((text) => (
                  <button
                    key={text}
                    type="button"
                    onClick={() => send(text)}
                    className="cursor-pointer rounded-full border border-accent/50 bg-accent/15 px-4 py-2 text-left text-sm text-accent-soft transition-colors hover:bg-accent hover:text-white"
                  >
                    {text}
                  </button>
                ))}
              </div>
            )}
            {busy && (
              <Bubble role="bot">
                <span className="sr-only">{c.typing}</span>
                <span aria-hidden="true" className="flex h-6 items-center gap-1.5">
                  {[0, 150, 300].map((ms) => (
                    <span key={ms} className="h-2 w-2 rounded-full bg-accent-soft motion-safe:animate-bounce" style={{ animationDelay: `${ms}ms` }} />
                  ))}
                </span>
              </Bubble>
            )}
            {failed && (
              <Bubble role="bot">
                {c.error}{" "}
                <a href={path("contact")} className={LINK}>{c.contact}</a>
              </Bubble>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
            className="relative border-t border-white/10 p-3"
          >
            <div className="flex items-end gap-2 rounded-2xl border border-white/15 bg-white/[0.06] p-1.5 pl-4 focus-within:border-accent-light">
              <textarea
                ref={inputRef}
                rows={1}
                value={draft}
                maxLength={MAX_LENGTH}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onKeyDown}
                aria-label={c.placeholder}
                placeholder={c.placeholder}
                className="max-h-28 min-h-10 flex-1 resize-none bg-transparent py-2 text-base text-white [field-sizing:content] ![outline-style:none] !ring-0 !ring-offset-0 !shadow-none !border-0 placeholder:text-navy-300"
              />
              <button
                type="submit"
                disabled={!draft.trim() || busy}
                aria-label={c.send}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-accent text-white transition-colors hover:bg-accent-light disabled:cursor-default disabled:opacity-40"
              >
                <Send size={18} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-center text-[0.7rem] text-navy-300">{c.notice}</p>
          </form>
        </div>
      )}
    </>
  );
}
