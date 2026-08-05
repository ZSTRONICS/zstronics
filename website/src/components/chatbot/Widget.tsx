"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { m, AnimatePresence } from "motion/react";
import {
  advance,
  createInitialState,
  getNode,
  type ChatState,
} from "./engine";
import { pageAwareGreeting, type FlowAction } from "./flow";
import { waLink, defaultWaPrefill } from "@/config/site";
import { trackEvent } from "@/components/consent/analytics";
import { DUR, EASE } from "@/components/motion/tokens";

const STORE_KEY = "zst-chat";
const TEASER_KEY = "zst-chat-teased";

/* ───────────────────────── inline lead mini-form ───────────────────────── */

function InlineLeadForm({ onDone }: { onDone: (ok: boolean) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const startedAt = useRef(Date.now());

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setErr("A name and a valid email is all we need.");
      return;
    }
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          source: "chatbot",
          website: "",
          startedAt: startedAt.current,
        }),
      });
      const data = (await res.json()) as { ok: boolean };
      if (data.ok) {
        trackEvent("generate_lead", { source: "chatbot" });
        onDone(true);
      } else setErr("That didn’t go through — try WhatsApp instead?");
    } catch {
      setErr("That didn’t go through — try WhatsApp instead?");
    } finally {
      setBusy(false);
    }
  };

  const field =
    "w-full rounded-[var(--radius-sharp)] border border-line-strong bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none";

  return (
    <form onSubmit={submit} className="space-y-2.5 p-3" noValidate>
      <label className="sr-only" htmlFor="zc-name">
        Name
      </label>
      <input
        id="zc-name"
        className={field}
        placeholder="Your name"
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <label className="sr-only" htmlFor="zc-email">
        Work email
      </label>
      <input
        id="zc-email"
        className={field}
        type="email"
        inputMode="email"
        autoComplete="email"
        spellCheck={false}
        placeholder="you@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <label className="sr-only" htmlFor="zc-msg">
        What do you want to automate?
      </label>
      <textarea
        id="zc-msg"
        className={`${field} resize-none`}
        rows={2}
        placeholder="What should stop being manual? (optional)"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      {err && (
        <p role="alert" className="text-xs text-err">
          {err}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="w-full cursor-pointer bg-accent px-4 py-2 text-sm font-medium text-[#0B0C0E] rounded-[var(--radius-sharp)] transition-colors duration-150 hover:bg-accent-hover disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
      >
        {busy ? "Sending…" : "Get my automation plan"}
      </button>
    </form>
  );
}

/* ─────────────────────────────── widget ────────────────────────────────── */

export default function ChatWidget() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [state, setState] = useState<ChatState | null>(null);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [input, setInput] = useState("");
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  /* restore or create conversation state lazily */
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(STORE_KEY);
      if (stored) {
        setState(JSON.parse(stored) as ChatState);
        return;
      }
    } catch {
      /* fresh state below */
    }
    setState(createInitialState(pageAwareGreeting(pathname)));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- greeting is initial-only
  }, []);

  /* persist */
  useEffect(() => {
    if (state) sessionStorage.setItem(STORE_KEY, JSON.stringify(state));
  }, [state]);

  /* proactive teaser: once per session, after 8s, only while closed */
  useEffect(() => {
    if (open || sessionStorage.getItem(TEASER_KEY)) return;
    const t = setTimeout(() => {
      setTeaser(true);
      sessionStorage.setItem(TEASER_KEY, "1");
    }, 8000);
    return () => clearTimeout(t);
  }, [open]);

  /* focus management + esc */
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setOpen(false);
          launcherRef.current?.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }
  }, [open]);

  /* keep transcript scrolled to latest */
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [state?.history.length, showLeadForm, open]);

  if (!state) return null;
  const node = getNode(state.nodeId);

  const performAction = (action: FlowAction | undefined) => {
    if (!action) return;
    switch (action.kind) {
      case "whatsapp":
        trackEvent("whatsapp_click", { location: "chatbot" });
        window.open(action.payload ?? waLink(defaultWaPrefill), "_blank", "noopener");
        break;
      case "book":
        router.push("/book");
        setOpen(false);
        break;
      case "link":
        if (action.payload) router.push(action.payload);
        setOpen(false);
        break;
      case "leadform":
        setShowLeadForm(true);
        break;
    }
  };

  const send = (value: number | string) => {
    setShowLeadForm(false);
    const next = advance(state, value);
    if (next !== state) {
      setState(next);
      performAction(next.pendingAction);
    }
  };

  const reset = () => {
    setShowLeadForm(false);
    setState(createInitialState(pageAwareGreeting(pathname)));
  };

  return (
    <>
      {/* teaser bubble */}
      <AnimatePresence>
        {teaser && !open && (
          <m.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: DUR.base, ease: EASE.out }}
            className="fixed bottom-[8.5rem] right-4 z-[80] max-w-[240px] border border-line-strong bg-raised p-3.5 text-sm text-ink rounded-[var(--radius-panel)] md:bottom-24 md:right-6"
          >
            Questions about a service or pricing? Instant answers — no hallucinations.
            <button
              type="button"
              onClick={() => setTeaser(false)}
              aria-label="Dismiss"
              className="absolute -right-2 -top-2 flex size-6 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-canvas text-xs text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
            >
              ✕
            </button>
          </m.div>
        )}
      </AnimatePresence>

      {/* launcher */}
      <button
        ref={launcherRef}
        type="button"
        aria-label={open ? "Close ZS Assistant" : "Open ZS Assistant — instant answers"}
        aria-expanded={open}
        onClick={() => {
          setTeaser(false);
          setOpen((v) => !v);
        }}
        className="fixed bottom-[5.5rem] right-4 z-[85] flex size-[52px] cursor-pointer items-center justify-center border border-line-strong bg-raised text-ink rounded-[var(--radius-panel)] transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 md:bottom-6 md:right-6 md:size-[60px]"
      >
        {open ? (
          <span aria-hidden className="text-lg">
            ✕
          </span>
        ) : (
          <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect
              x="3"
              y="4"
              width="18"
              height="14"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M8 21l3-3" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="8.5" cy="11" r="1.2" fill="currentColor" />
            <circle cx="12" cy="11" r="1.2" fill="currentColor" />
            <circle cx="15.5" cy="11" r="1.2" fill="currentColor" />
          </svg>
        )}
      </button>

      {/* panel */}
      <AnimatePresence>
        {open && (
          <m.div
            role="dialog"
            aria-modal="false"
            aria-label="ZS Assistant"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: DUR.base, ease: EASE.out }}
            className="fixed inset-0 z-[84] flex h-dvh flex-col bg-canvas md:inset-auto md:bottom-24 md:right-6 md:h-[560px] md:max-h-[calc(100dvh-8rem)] md:w-[380px] md:rounded-[var(--radius-panel)] md:border md:border-line-strong overscroll-contain"
          >
            {/* header */}
            <div className="hairline-b flex items-center gap-2.5 px-4 py-3">
              <span className="size-2 rounded-full bg-ok" aria-hidden />
              <p className="text-sm font-medium text-ink">ZS Assistant</p>
              <p className="mono-label text-ink-subtle">instant · no hallucinations</p>
              <div className="ml-auto flex items-center gap-1">
                <button
                  type="button"
                  onClick={reset}
                  className="mono-label cursor-pointer px-2 py-1 text-ink-subtle hover:text-ink rounded-[var(--radius-sharp)] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                >
                  restart
                </button>
                <button
                  type="button"
                  aria-label="Close chat"
                  onClick={() => {
                    setOpen(false);
                    launcherRef.current?.focus();
                  }}
                  className="cursor-pointer px-2 py-1 text-ink-muted hover:text-ink rounded-[var(--radius-sharp)] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 md:hidden"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* transcript */}
            <div
              ref={logRef}
              role="log"
              aria-live="polite"
              className="flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-4 py-4"
            >
              {state.history.map((msg, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-[var(--radius-panel)] px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.from === "bot"
                      ? "bg-surface text-ink"
                      : "ml-auto bg-accent/15 border border-accent/30 text-ink"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              {showLeadForm && (
                <div className="rounded-[var(--radius-panel)] border border-line-strong bg-surface">
                  <InlineLeadForm
                    onDone={(ok) => {
                      if (ok) {
                        // leadform node's replies[0] is "Details sent" → thanks
                        send(0);
                      }
                    }}
                  />
                </div>
              )}
            </div>

            {/* quick replies */}
            {!showLeadForm && node.replies && node.replies.length > 0 && (
              <div className="flex flex-wrap gap-2 px-4 pb-3">
                {node.replies.map((r, i) => (
                  <button
                    key={r.label}
                    type="button"
                    onClick={() => send(i)}
                    className="cursor-pointer rounded-[var(--radius-sharp)] border border-line-strong px-3 py-1.5 text-sm text-ink-muted transition-colors duration-150 hover:border-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            )}

            {/* free-text input */}
            <form
              className="hairline-t flex items-center gap-2 px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
              onSubmit={(e) => {
                e.preventDefault();
                if (input.trim()) {
                  send(input);
                  setInput("");
                }
              }}
            >
              <label className="sr-only" htmlFor="zc-input">
                Ask about services, pricing, or booking
              </label>
              <input
                id="zc-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a service, pricing…"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-[var(--radius-sharp)] border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send"
                className="cursor-pointer bg-accent px-4 py-2.5 text-sm font-medium text-[#0B0C0E] rounded-[var(--radius-sharp)] transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
              >
                →
              </button>
            </form>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
