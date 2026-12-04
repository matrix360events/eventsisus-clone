"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { eventTypes } from "@/data/eventTypes";

export default function MemberForm({ source = "resources" }: { source?: string }) {
  const router = useRouter();
  const [f, setF] = useState({ name: "", phone: "", email: "", organisation: "", role: "", eventType: "", month: "", guests: "", city: "" });
  const [state, setState] = useState<{ s: "idle" | "sending" | "error"; msg?: string }>({ s: "idle" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setState({ s: "sending" });
        try {
          const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, source }) });
          const d = await res.json();
          if (!res.ok) throw new Error(d.error || "Not saved. Try again.");
          router.refresh();
        } catch (err) {
          setState({ s: "error", msg: err instanceof Error ? err.message : "Not saved. Try again." });
        }
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <label className="block"><span className="text-sm font-semibold">Name</span><input required autoComplete="name" className="input mt-1.5" value={f.name} onChange={set("name")} /></label>
      <label className="block"><span className="text-sm font-semibold">Mobile</span><input required type="tel" inputMode="tel" autoComplete="tel" className="input mt-1.5" value={f.phone} onChange={set("phone")} /></label>
      <label className="block"><span className="text-sm font-semibold">Email</span><input required type="email" autoComplete="email" className="input mt-1.5" value={f.email} onChange={set("email")} /></label>
      <label className="block"><span className="text-sm font-semibold">Company or family name</span><input className="input mt-1.5" autoComplete="organization" value={f.organisation} onChange={set("organisation")} /></label>
      <label className="block"><span className="text-sm font-semibold">What are you planning?</span>
        <select required className="input mt-1.5" value={f.eventType} onChange={set("eventType")}>
          <option value="">Choose one</option>
          {eventTypes.map((t) => <option key={t.slug}>{t.name}</option>)}
          <option>Not sure yet</option>
        </select>
      </label>
      <label className="block"><span className="text-sm font-semibold">Roughly when</span><input className="input mt-1.5" placeholder="Month or season" value={f.month} onChange={set("month")} /></label>
      <label className="block"><span className="text-sm font-semibold">Guests</span><input type="number" min={1} className="input mt-1.5" value={f.guests} onChange={set("guests")} /></label>
      <label className="block"><span className="text-sm font-semibold">City</span><input className="input mt-1.5" value={f.city} onChange={set("city")} /></label>
      {state.s === "error" && <p role="alert" className="sm:col-span-2 text-rani font-semibold">{state.msg}</p>}
      <div className="sm:col-span-2">
        <button disabled={state.s === "sending"} className="px-7 py-4 rounded-full bg-ink text-white font-semibold disabled:opacity-50">{state.s === "sending" ? "Unlocking" : "Unlock the documents"}</button>
        <p className="text-xs text-muted mt-2">We use these details to tailor what we send you. We do not share them with providers unless you send a brief.</p>
      </div>
    </form>
  );
}
