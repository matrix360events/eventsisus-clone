"use client";
import { useEffect, useRef, useState } from "react";
import RichText, { ActionLinks } from "./RichText";

type Msg = { role: "user" | "assistant"; content: string; actions?: { label: string; href: string }[] };

const starters = [
  "Offsite for 60 people in Goa in March, premium",
  "What does a Sufi band cost for a wedding?",
  "When is the best time for an event in Udaipur?",
  "What makes a dealer meet work?",
];

const KEY = "evs-chat";

export default function AssistantChat({ compact = false, seed }: { compact?: boolean; seed?: string }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const seeded = useRef(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) setMessages(JSON.parse(saved));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(messages.slice(-20)));
    } catch {}
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setError("");
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "The assistant could not answer that.");
      setMessages([...next, { role: "assistant", content: data.reply, actions: data.actions }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "The assistant could not answer that. Try again.");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (seed && !seeded.current) {
      seeded.current = true;
      send(seed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed]);

  return (
    <div className={`flex flex-col ${compact ? "h-full" : "min-h-[32rem]"}`}>
      <div ref={listRef} className="flex-1 overflow-y-auto space-y-4 pr-1" aria-live="polite">
        {messages.length === 0 && (
          <div>
            <p className="text-muted">Ask about costs, places, acts, timelines or what makes an event work. Describe your event in one line to get a budget.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {starters.map((s) => (
                <button key={s} onClick={() => send(s)} className="text-left text-sm px-3 py-2 rounded-xl bg-card border border-mist hover:border-ink/30">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] bg-ink text-white rounded-2xl rounded-br-md px-4 py-2.5">{m.content}</p>
            </div>
          ) : (
            <div key={i} className="max-w-[92%] bg-card border border-mist rounded-2xl rounded-bl-md px-4 py-3 leading-relaxed">
              <RichText text={m.content} />
              <ActionLinks actions={m.actions ?? []} />
            </div>
          )
        )}
        {busy && (
          <div className="inline-flex gap-1 px-4 py-3 rounded-2xl bg-card border border-mist" aria-label="The assistant is writing">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-2 w-2 rounded-full bg-muted animate-bounce" style={{ animationDelay: `${d * 120}ms` }} />
            ))}
          </div>
        )}
        {error && <p className="text-rani text-sm">{error}</p>}
      </div>
      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor={compact ? "dock-q" : "page-q"} className="sr-only">Your question</label>
        <input
          id={compact ? "dock-q" : "page-q"}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about your event"
          className="flex-1 min-w-0 rounded-full border border-mist bg-card px-4 py-3 outline-none focus:border-ink/40"
        />
        <button disabled={busy || !input.trim()} className="rounded-full bg-ink text-white px-5 font-semibold disabled:opacity-40">
          Ask
        </button>
      </form>
      {messages.length > 0 && (
        <button onClick={() => setMessages([])} className="mt-2 self-start text-xs text-muted underline">
          Start a new conversation
        </button>
      )}
    </div>
  );
}
