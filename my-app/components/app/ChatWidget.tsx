"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, SendHorizontal, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "assistant"; text: string; note?: string };

const hello: Message = {
  role: "assistant",
  text: "Hi, I'm Zero. Ask me about reporting waste, points, pickups or how to recycle something.",
};

const suggestions = ["How do I report waste?", "How do I earn points?", "How can I recycle a battery?"];

// Floating assistant in the bottom-right corner
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([hello]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Keep the newest message in view
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending, open]);

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || sending) return;
    const history: Message[] = [...messages, { role: "user", text: question }];
    setMessages(history);
    setInput("");
    setSending(true);
    try {
      const response = await fetch("/user/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(1) }),
      });
      if (!response.ok) throw new Error("Chat request failed");
      const { reply, mock } = await response.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: reply, note: mock ? "AI is unavailable, so this is a prepared answer." : undefined },
      ]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", text: "Sorry, I couldn't answer just now. Please try again." }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="print:hidden">
      {open && (
        <section
          id="wz-chat"
          role="dialog"
          aria-label="WasteZero assistant"
          className="fixed bottom-24 right-3 z-[60] flex h-[min(34rem,calc(100dvh-7.5rem))] w-[calc(100vw-1.5rem)] origin-bottom-right flex-col overflow-hidden rounded-3xl bg-white text-ink shadow-lift ring-1 ring-ink-900/10 animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4 sm:right-6 sm:w-[23rem]"
        >
          <header className="flex items-center gap-3 bg-lime-600 px-4 py-3.5 text-white">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-lime-700">
              <Sparkles className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-base font-semibold">Zero assistant</p>
              <p className="flex items-center gap-1.5 text-xs text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-200" /> Powered by AI
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid h-9 w-9 place-items-center rounded-full text-white transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-cream p-4">
            {messages.map((m, i) => (
              <div key={i} className={cn("flex flex-col", m.role === "user" ? "items-end" : "items-start")}>
                <p
                  className={cn(
                    "max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                    m.role === "user" ? "rounded-br-md bg-lime-600 text-white" : "rounded-bl-md bg-white shadow-soft"
                  )}
                >
                  {m.text}
                </p>
                {m.note && <p className="mt-1 text-[0.6875rem] text-ink-400">{m.note}</p>}
              </div>
            ))}
            {sending && (
              <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 shadow-soft" aria-label="Typing">
                {[0, 150, 300].map((delay) => (
                  <span key={delay} className="h-2 w-2 animate-bounce rounded-full bg-ink-300" style={{ animationDelay: `${delay}ms` }} />
                ))}
              </div>
            )}
            {messages.length === 1 && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-lime-600/25 bg-white px-3.5 py-2 text-left text-[0.8125rem] font-semibold text-ink-700 transition hover:bg-lime-100"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-ink-900/[0.06] p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={600}
              placeholder="Type your message..."
              aria-label="Message"
              className="field h-11 min-w-0 flex-1 rounded-full py-2"
            />
            <button
              type="submit"
              disabled={!input.trim() || sending}
              aria-label="Send message"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime-600 text-white transition hover:bg-lime-700 active:scale-95 disabled:opacity-40"
            >
              <SendHorizontal className="h-5 w-5" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        id="wz-chat-button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="wz-chat"
        aria-label={open ? "Close chat" : "Open chat assistant"}
        className="fixed bottom-5 right-4 z-[60] grid h-14 w-14 place-items-center rounded-full bg-lime-600 text-white shadow-lift ring-4 ring-lime-200/80 transition hover:scale-105 active:scale-95 sm:right-6"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && messages.length === 1 && (
          <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-lime-200 ring-2 ring-lime-700" />
        )}
      </button>
    </div>
  );
}
