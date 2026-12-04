"use client";
import { useState } from "react";
import { supplierCategories } from "@/data/talent";

const kinds = [
  { key: "venue", label: "Hotel or venue" },
  { key: "vendor", label: "Vendor or supplier" },
  { key: "artiste", label: "Artiste, performer or speaker" },
  { key: "planner", label: "Planner or agency" },
  { key: "territory", label: "Territory partner" },
];

export default function PartnerForm({ initialKind }: { initialKind: string }) {
  const [f, setF] = useState({ kind: kinds.some((k) => k.key === initialKind) ? initialKind : "vendor", business: "", category: "", name: "", phone: "", email: "", cities: "", website: "", about: "" });
  const [state, setState] = useState<{ s: "idle" | "sending" | "done" | "error"; msg?: string; ref?: string; validation?: boolean }>({ s: "idle" });
  if (state.s === "done") {
    return (
      <div className="rounded-3xl bg-leaf-soft p-8" role="status">
        <h2 className="font-display text-3xl font-bold">Application received</h2>
        <p className="mt-2">Reference {state.ref}. We will be in touch to set up your profile.</p>
        {state.validation && <p className="mt-2 text-ink/80">Light, sound and LED partners go through a short technical validation before the profile goes live.</p>}
        <p className="mt-2 text-ink/80">Your profile starts in our internal panel and becomes visible to customers as it is verified and you complete events.</p>
      </div>
    );
  }
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setState({ s: "sending" });
        try {
          const res = await fetch("/api/partner", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
          const d = await res.json();
          if (!res.ok) throw new Error(d.error || "Not sent. Try again.");
          setState({ s: "done", ref: d.ref, validation: d.validation });
        } catch (err) {
          setState({ s: "error", msg: err instanceof Error ? err.message : "Not sent. Try again." });
        }
      }}
      className="space-y-6"
    >
      <fieldset>
        <legend className="text-sm font-semibold mb-2">I am joining as</legend>
        <div className="flex flex-wrap gap-2">
          {kinds.map((k) => (
            <label key={k.key} className={`cursor-pointer rounded-full px-4 py-2 border ${f.kind === k.key ? "bg-ink text-white border-ink" : "border-mist bg-card"}`}>
              <input type="radio" name="kind" value={k.key} checked={f.kind === k.key} onChange={set("kind")} className="sr-only" />
              {k.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="text-sm font-semibold">{f.kind === "artiste" ? "Stage or act name" : "Business name"}</span><input required className="input mt-1.5" value={f.business} onChange={set("business")} /></label>
        {f.kind !== "territory" && (
          <label className="block"><span className="text-sm font-semibold">Category</span>
            <select className="input mt-1.5" value={f.category} onChange={set("category")}>
              <option value="">Choose a category</option>
              {supplierCategories.map((c) => <option key={c.name}>{c.name}</option>)}
            </select>
          </label>
        )}
        <label className="block"><span className="text-sm font-semibold">Your name</span><input required autoComplete="name" className="input mt-1.5" value={f.name} onChange={set("name")} /></label>
        <label className="block"><span className="text-sm font-semibold">Mobile</span><input required type="tel" inputMode="tel" autoComplete="tel" className="input mt-1.5" value={f.phone} onChange={set("phone")} /></label>
        <label className="block"><span className="text-sm font-semibold">Email</span><input type="email" autoComplete="email" className="input mt-1.5" value={f.email} onChange={set("email")} /></label>
        <label className="block"><span className="text-sm font-semibold">{f.kind === "territory" ? "City or state you want to cover" : "Cities you serve"}</span><input className="input mt-1.5" value={f.cities} onChange={set("cities")} /></label>
        <label className="block sm:col-span-2"><span className="text-sm font-semibold">Website or social profile</span><input className="input mt-1.5" value={f.website} onChange={set("website")} /></label>
        <label className="block sm:col-span-2"><span className="text-sm font-semibold">{f.kind === "territory" ? "Your background in events, hospitality or sales" : "Tell customers what you do best"}</span><textarea rows={4} className="input mt-1.5" value={f.about} onChange={set("about")} /></label>
      </div>
      {state.s === "error" && <p role="alert" className="text-rani font-semibold">{state.msg}</p>}
      <button disabled={state.s === "sending"} className="px-7 py-4 rounded-full bg-ink text-white font-semibold disabled:opacity-50">{state.s === "sending" ? "Sending" : "Submit application"}</button>
      <p className="text-xs text-muted">Submitting this form does not sign you up to anything. Commission terms are agreed in a partner agreement before any business is routed to you.</p>
    </form>
  );
}
