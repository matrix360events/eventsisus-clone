"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { estimate, type Brief } from "@/lib/estimate";
import { rangeShort } from "@/lib/format";
import { eventTypes } from "@/data/eventTypes";
import { places } from "@/data/places";
import { providers } from "@/data/providers";

type Routing = "chosen" | "match";

export default function EnquiryForm({ initial, initialRouting, topic }: { initial: Brief; initialRouting: Routing; topic?: string }) {
  const [b, setB] = useState<Brief>(initial);
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState(topic === "sponsorship" ? "We are looking for sponsors for this event." : "");
  const [routing, setRouting] = useState<Routing>(initialRouting);
  const [picked, setPicked] = useState<string[]>([]);
  const [named, setNamed] = useState("");
  const [contact, setContact] = useState({ name: "", phone: "", email: "", city: "" });
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<{ status: "idle" | "sending" | "done" | "error"; msg?: string; ref?: string }>({ status: "idle" });
  const e = useMemo(() => estimate(b), [b]);

  const chosenList = [...picked.map((id) => providers.find((p) => p.id === id)?.name ?? id), ...named.split(",").map((s) => s.trim()).filter(Boolean)];

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...contact,
          consent,
          routing,
          providers: routing === "chosen" ? chosenList : [],
          eventType: e.event.name,
          guests: b.guests,
          days: b.days,
          place: e.place.name,
          tier: b.tier,
          date,
          budgetLow: Math.round(e.total[0]),
          budgetHigh: Math.round(e.total[1]),
          notes,
          topic,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Your brief was not sent. Check the form and try again.");
      setState({ status: "done", ref: data.ref });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setState({ status: "error", msg: err instanceof Error ? err.message : "Your brief was not sent. Try again." });
    }
  }

  if (state.status === "done") {
    return (
      <div className="rounded-3xl bg-leaf-soft p-8 max-w-2xl">
        <h2 className="font-display text-3xl font-bold">Brief received</h2>
        <p className="mt-2">Your reference is <strong>{state.ref}</strong>.</p>
        {routing === "chosen" ? (
          <p className="mt-3 text-ink/80">It will go only to {chosenList.join(", ")}. They will contact you directly with proposals.{named.trim() ? " Anyone you named who is not yet on eventsisus will be invited to respond to your brief." : ""}</p>
        ) : (
          <p className="mt-3 text-ink/80">We will shortlist providers that fit your brief and send you the list to approve. Nothing is shared with anyone until you say yes.</p>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/resources" className="px-5 py-3 rounded-full bg-ink text-white font-semibold">Get the planning documents</Link>
          <Link href="/plan" className="px-5 py-3 rounded-full border border-ink/20 font-semibold">Back to the planner</Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-10 lg:grid-cols-[1fr_20rem] items-start">
      <div className="space-y-10">
        <fieldset className="space-y-4">
          <legend className="font-display text-2xl font-bold">Your event</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold">Event</span>
              <select className="input mt-1.5" value={b.type} onChange={(ev) => setB({ ...b, type: ev.target.value })}>
                {eventTypes.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Where</span>
              <select className="input mt-1.5" value={b.place} onChange={(ev) => setB({ ...b, place: ev.target.value })}>
                {places.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Guests</span>
              <input className="input mt-1.5" type="number" min={1} value={b.guests} onChange={(ev) => setB({ ...b, guests: Math.max(1, Number(ev.target.value) || 1) })} />
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Days</span>
              <input className="input mt-1.5" type="number" min={1} max={10} value={b.days} onChange={(ev) => setB({ ...b, days: Math.max(1, Math.min(10, Number(ev.target.value) || 1)) })} />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold">When</span>
              <input className="input mt-1.5" placeholder="A date, a month or a range, for example mid-February" value={date} onChange={(ev) => setDate(ev.target.value)} />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold">Anything providers should know</span>
              <textarea className="input mt-1.5" rows={4} placeholder="Purpose, must-haves, the feel you want, what has not worked before" value={notes} onChange={(ev) => setNotes(ev.target.value)} />
            </label>
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="font-display text-2xl font-bold">Who should receive it?</legend>
          <label className={`block rounded-2xl border-2 p-5 cursor-pointer ${routing === "chosen" ? "border-ink bg-card" : "border-mist"}`}>
            <span className="flex items-start gap-3">
              <input type="radio" name="routing" checked={routing === "chosen"} onChange={() => setRouting("chosen")} className="mt-1 h-4 w-4 accent-[var(--ink)]" />
              <span>
                <span className="font-semibold block">Only providers I choose</span>
                <span className="text-sm text-muted">Your brief goes to these names and no one else.</span>
              </span>
            </span>
            {routing === "chosen" && (
              <div className="mt-4 pl-7 space-y-3">
                {providers.map((p) => (
                  <label key={p.id} className="flex items-start gap-3 rounded-xl bg-paper p-3">
                    <input
                      type="checkbox"
                      checked={picked.includes(p.id)}
                      onChange={(ev) => setPicked((x) => (ev.target.checked ? [...x, p.id] : x.filter((y) => y !== p.id)))}
                      className="mt-1 h-4 w-4 accent-[var(--ink)]"
                    />
                    <span>
                      <span className="font-semibold">{p.name}</span> <span className="text-sm text-muted">{p.category}</span>
                      <span className="block text-sm text-muted">{p.note}</span>
                      {p.disclosure && <span className="block text-xs text-muted mt-1">{p.disclosure}</span>}
                    </span>
                  </label>
                ))}
                <label className="block">
                  <span className="text-sm font-semibold">Name any venue, vendor or planner you want to hear from</span>
                  <input className="input mt-1.5" placeholder="Separate names with commas" value={named} onChange={(ev) => setNamed(ev.target.value)} />
                  <span className="text-xs text-muted">More verified partners are being added. If someone you name is not on eventsisus yet, we invite them to respond.</span>
                </label>
              </div>
            )}
          </label>
          <label className={`block rounded-2xl border-2 p-5 cursor-pointer ${routing === "match" ? "border-ink bg-card" : "border-mist"}`}>
            <span className="flex items-start gap-3">
              <input type="radio" name="routing" checked={routing === "match"} onChange={() => setRouting("match")} className="mt-1 h-4 w-4 accent-[var(--ink)]" />
              <span>
                <span className="font-semibold block">Suggest providers for me</span>
                <span className="text-sm text-muted">We shortlist up to five who fit your brief and show you the list first. Nothing is shared until you approve it.</span>
              </span>
            </span>
          </label>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="font-display text-2xl font-bold">How providers reach you</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold">Name</span>
              <input required className="input mt-1.5" autoComplete="name" value={contact.name} onChange={(ev) => setContact({ ...contact, name: ev.target.value })} />
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Mobile</span>
              <input required className="input mt-1.5" type="tel" autoComplete="tel" inputMode="tel" value={contact.phone} onChange={(ev) => setContact({ ...contact, phone: ev.target.value })} />
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Email</span>
              <input className="input mt-1.5" type="email" autoComplete="email" value={contact.email} onChange={(ev) => setContact({ ...contact, email: ev.target.value })} />
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Your city</span>
              <input className="input mt-1.5" autoComplete="address-level2" value={contact.city} onChange={(ev) => setContact({ ...contact, city: ev.target.value })} />
            </label>
          </div>
          <label className="flex items-start gap-3">
            <input type="checkbox" checked={consent} onChange={(ev) => setConsent(ev.target.checked)} className="mt-1 h-4 w-4 accent-[var(--ink)]" />
            <span className="text-sm">
              Share my brief and contact details {routing === "chosen" ? "with the providers I chose" : "with the providers I approve"}. See the <Link href="/legal/privacy" className="underline">privacy notice</Link>.
            </span>
          </label>
        </fieldset>

        {state.status === "error" && <p className="text-rani font-semibold" role="alert">{state.msg}</p>}
        <button disabled={state.status === "sending"} className="px-7 py-4 rounded-full bg-ink text-white font-semibold text-lg disabled:opacity-50">
          {state.status === "sending" ? "Sending your brief" : routing === "chosen" ? "Send my brief" : "Ask for suggestions"}
        </button>
      </div>

      <aside className="order-first lg:order-none lg:sticky lg:top-20 rounded-3xl bg-ink text-white p-6">
        <p className="text-white/70 text-sm">Indicative budget sent with your brief</p>
        <p className="font-display text-3xl font-extrabold mt-1">{rangeShort(e.total[0], e.total[1])}</p>
        <p className="text-white/70 text-sm mt-2">{e.event.name} for {b.guests.toLocaleString("en-IN")} guests, {b.days} day{b.days > 1 ? "s" : ""} in {e.place.name}, {b.tier}.</p>
        <p className="text-white/55 text-xs mt-3">Providers see this as a guide, so their proposals answer the same brief.</p>
      </aside>
    </form>
  );
}
