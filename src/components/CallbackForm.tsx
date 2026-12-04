"use client";
import { useState } from "react";

type Kind = "producer" | "video" | "emergency";

const copy: Record<Kind, { button: string; done: string; messageLabel: string; when?: string }> = {
  producer: { button: "Request a call", done: "A producer will call you back.", messageLabel: "What are you planning?", when: "Best time to call" },
  video: { button: "Request a video consultation", done: "We will send you a video call link for a time that suits you.", messageLabel: "What would you like to cover?", when: "Preferred day and time" },
  emergency: { button: "Get emergency help", done: "Your request is with the emergency desk. Keep your phone close.", messageLabel: "What has gone wrong, and what do you need?" },
};

export default function CallbackForm({ kind, dark = false }: { kind: Kind; dark?: boolean }) {
  const c = copy[kind];
  const [f, setF] = useState({ name: "", phone: "", email: "", city: "", when: "", message: "" });
  const [state, setState] = useState<{ s: "idle" | "sending" | "done" | "error"; msg?: string; ref?: string }>({ s: "idle" });
  const input = `input mt-1.5 ${dark ? "!bg-white/10 !border-white/20 !text-white placeholder:text-white/50" : ""}`;
  if (state.s === "done") {
    return (
      <div className={`rounded-2xl p-5 ${dark ? "bg-white/10" : "bg-leaf-soft"}`} role="status">
        <p className="font-semibold">{c.done}</p>
        <p className="text-sm mt-1 opacity-80">Reference {state.ref}</p>
      </div>
    );
  }
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setState({ s: "sending" });
        try {
          const res = await fetch("/api/callback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, kind }) });
          const d = await res.json();
          if (!res.ok) throw new Error(d.error || "Not sent. Try again.");
          setState({ s: "done", ref: d.ref });
        } catch (err) {
          setState({ s: "error", msg: err instanceof Error ? err.message : "Not sent. Try again." });
        }
      }}
      className="grid gap-3 sm:grid-cols-2"
    >
      <label className="block"><span className="text-sm font-semibold">Name</span><input required autoComplete="name" className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
      <label className="block"><span className="text-sm font-semibold">Mobile</span><input required type="tel" inputMode="tel" autoComplete="tel" className={input} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></label>
      {kind !== "emergency" && (
        <label className="block"><span className="text-sm font-semibold">Email</span><input type="email" autoComplete="email" className={input} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
      )}
      <label className="block"><span className="text-sm font-semibold">{kind === "emergency" ? "City and venue" : "City"}</span><input className={input} value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} /></label>
      {c.when && (
        <label className="block sm:col-span-2"><span className="text-sm font-semibold">{c.when}</span><input className={input} value={f.when} onChange={(e) => setF({ ...f, when: e.target.value })} /></label>
      )}
      <label className="block sm:col-span-2"><span className="text-sm font-semibold">{c.messageLabel}</span><textarea rows={3} className={input} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
      {state.s === "error" && <p role="alert" className={`sm:col-span-2 font-semibold ${dark ? "text-marigold" : "text-rani"}`}>{state.msg}</p>}
      <div className="sm:col-span-2">
        <button disabled={state.s === "sending"} className={`px-6 py-3.5 rounded-full font-semibold disabled:opacity-50 ${dark ? "bg-white text-rani" : "bg-ink text-white"}`}>
          {state.s === "sending" ? "Sending" : c.button}
        </button>
      </div>
    </form>
  );
}
