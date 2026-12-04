"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { estimate, briefToQuery, type Brief } from "@/lib/estimate";
import { inrShort, rangeShort } from "@/lib/format";
import { eventTypes, families, findEventType } from "@/data/eventTypes";
import { places } from "@/data/places";
import { tiers, type ItemKey, GST } from "@/data/costModel";

const placeGroups: { label: string; kinds: string[] }[] = [
  { label: "Metros and cities", kinds: ["metro", "city"] },
  { label: "Getaways near Kolkata", kinds: ["getaway"] },
  { label: "Destinations in India", kinds: ["destination"] },
  { label: "Abroad", kinds: ["international"] },
];

export default function Planner({ initial }: { initial: Brief }) {
  const [b, setB] = useState<Brief>(initial);
  const [tab, setTab] = useState<"sheet" | "walk">("sheet");
  const [copied, setCopied] = useState(false);
  const e = useMemo(() => estimate(b), [b]);
  const q = briefToQuery(b);

  useEffect(() => {
    window.history.replaceState(null, "", `/plan?${q}`);
  }, [q]);

  const set = <K extends keyof Brief>(k: K, v: Brief[K]) => setB((x) => ({ ...x, [k]: v }));
  const toggle = (k: ItemKey, v: boolean) => setB((x) => ({ ...x, items: { ...(x.items ?? {}), [k]: v } }));
  const changeType = (slug: string) => {
    const t = findEventType(slug)!;
    setB((x) => ({
      ...x,
      type: slug,
      guests: t.defaults.guests,
      days: t.defaults.days,
      tier: t.defaults.tier,
      stay: t.defaults.stay,
      travelling: t.items.travel !== undefined ? t.defaults.guests : 0,
      items: undefined,
    }));
  };

  const gstHi = e.total[1] * GST;

  return (
    <div className="grid gap-8 lg:grid-cols-[22rem_1fr] items-start">
      {/* Controls */}
      <aside className="lg:sticky lg:top-20 rounded-3xl bg-card border border-mist p-5 space-y-5 no-print">
        <Field label="What are you planning?" htmlFor="type">
          <select id="type" value={b.type} onChange={(ev) => changeType(ev.target.value)} className="input">
            {families.map((f) => (
              <optgroup key={f} label={f}>
                {eventTypes.filter((t) => t.family === f).map((t) => (
                  <option key={t.slug} value={t.slug}>{t.name}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Guests" htmlFor="guests">
            <input id="guests" type="number" inputMode="numeric" min={1} max={50000} value={b.guests} onChange={(ev) => set("guests", Math.max(1, Math.min(50000, Number(ev.target.value) || 1)))} className="input" />
          </Field>
          <Field label="Days" htmlFor="days">
            <input id="days" type="number" inputMode="numeric" min={1} max={10} value={b.days} onChange={(ev) => set("days", Math.max(1, Math.min(10, Number(ev.target.value) || 1)))} className="input" />
          </Field>
        </div>
        <Field label="Where" htmlFor="place">
          <select id="place" value={b.place} onChange={(ev) => set("place", ev.target.value)} className="input">
            {placeGroups.map((g) => (
              <optgroup key={g.label} label={g.label}>
                {places.filter((p) => g.kinds.includes(p.kind)).map((p) => (
                  <option key={p.slug} value={p.slug}>{p.name}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </Field>
        <fieldset>
          <legend className="text-sm font-semibold mb-2">The feel</legend>
          <div className="grid grid-cols-3 gap-1 rounded-2xl bg-mist p-1">
            {tiers.map((t) => (
              <button
                key={t.key}
                type="button"
                aria-pressed={b.tier === t.key}
                onClick={() => set("tier", t.key)}
                className={`rounded-xl py-2 text-sm ${b.tier === t.key ? "bg-ink text-white font-semibold" : "hover:bg-white/60"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted mt-2">{tiers.find((t) => t.key === b.tier)?.note}</p>
        </fieldset>
        <label className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold">Guests stay overnight</span>
          <input type="checkbox" checked={b.stay} onChange={(ev) => set("stay", ev.target.checked)} className="h-5 w-5 accent-[var(--ink)]" />
        </label>
        <Field label="Guests travelling in by air or rail" htmlFor="travelling">
          <input id="travelling" type="number" inputMode="numeric" min={0} max={b.guests} value={b.travelling} onChange={(ev) => set("travelling", Math.max(0, Math.min(b.guests, Number(ev.target.value) || 0)))} className="input" />
        </Field>
        <label className="flex items-start justify-between gap-3 rounded-2xl bg-marigold-soft p-3">
          <span>
            <span className="text-sm font-semibold block">Have the whole event managed</span>
            <span className="text-xs text-ink/70">Adds a planning fee of 15 to 20% of managed spend, minimum fee applies</span>
          </span>
          <input type="checkbox" checked={b.planning} onChange={(ev) => set("planning", ev.target.checked)} className="h-5 w-5 mt-0.5 accent-[var(--ink)]" />
        </label>
      </aside>

      {/* Sheet */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-muted">{e.event.name} for {e.brief.guests.toLocaleString("en-IN")} guests, {e.brief.days} day{e.brief.days > 1 ? "s" : ""} in {e.place.name}</p>
            <p className="font-display font-extrabold text-5xl sm:text-6xl tracking-tight mt-1">{rangeShort(e.total[0], e.total[1])}</p>
            <p className="text-muted mt-1">About {rangeShort(e.perGuest[0], e.perGuest[1])} per guest, before GST</p>
          </div>
          <div className="flex flex-wrap gap-2 no-print">
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(window.location.href);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                } catch {}
              }}
              className="px-4 py-2.5 rounded-full border border-ink/20 font-semibold text-sm hover:bg-mist"
            >
              {copied ? "Link copied" : "Copy link"}
            </button>
            <button onClick={() => window.print()} className="px-4 py-2.5 rounded-full border border-ink/20 font-semibold text-sm hover:bg-mist">Print or save PDF</button>
            <Link href={`/enquire?${q}`} className="px-4 py-2.5 rounded-full bg-ink text-white font-semibold text-sm">Send this brief</Link>
          </div>
        </div>

        <div role="tablist" aria-label="Plan views" className="mt-8 flex gap-1 border-b border-mist no-print">
          {[
            ["sheet", "Cost sheet"],
            ["walk", "What makes it work"],
          ].map(([k, label]) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k as "sheet" | "walk")}
              className={`px-4 py-3 -mb-px border-b-2 font-semibold ${tab === k ? "border-rani text-ink" : "border-transparent text-muted hover:text-ink"}`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "sheet" ? (
          <div className="mt-4">
            <table className="w-full text-left border-separate border-spacing-y-1">
              <caption className="sr-only">Indicative cost lines</caption>
              <thead className="text-sm text-muted">
                <tr>
                  <th scope="col" className="font-normal py-2 pl-3 w-10"><span className="sr-only">Include</span></th>
                  <th scope="col" className="font-normal py-2">Line</th>
                  <th scope="col" className="font-normal py-2 text-right pr-3">Indicative range</th>
                </tr>
              </thead>
              <tbody>
                {e.lines.map((l) => (
                  <tr key={l.key} className={`${l.included ? "bg-card" : "bg-transparent text-muted"} align-top`}>
                    <td className="py-3 pl-3 rounded-l-2xl">
                      <input
                        type="checkbox"
                        aria-label={`Include ${l.label}`}
                        checked={l.included}
                        onChange={(ev) => toggle(l.key, ev.target.checked)}
                        className="h-5 w-5 mt-0.5 accent-[var(--ink)] no-print"
                      />
                    </td>
                    <td className="py-3 pr-3">
                      <span className={`font-semibold ${l.included ? "" : "line-through decoration-1"}`}>{l.label}</span>
                      <span className="block text-sm text-muted">{l.basis}. {l.hint}</span>
                    </td>
                    <td className="py-3 pr-3 text-right tabular-nums rounded-r-2xl whitespace-nowrap">
                      {!l.included ? <span className="text-sm">Not included</span> : l.hi <= 0 ? <span className="text-sm">None</span> : <>{inrShort(l.lo)} to {inrShort(l.hi)}</>}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                {e.planningFee && (
                  <tr>
                    <td />
                    <td className="pt-4 font-semibold">Event cost</td>
                    <td className="pt-4 text-right pr-3 font-semibold tabular-nums">{rangeShort(e.subtotal[0], e.subtotal[1])}</td>
                  </tr>
                )}
                {e.planningFee && (
                  <tr>
                    <td />
                    <td className="pt-2">Planning fee, 15 to 20% of managed spend (minimum fee applies)</td>
                    <td className="pt-2 text-right pr-3 tabular-nums">{rangeShort(e.planningFee[0], e.planningFee[1])}</td>
                  </tr>
                )}
                <tr>
                  <td />
                  <td className="pt-2 font-display text-xl font-bold">Total before GST</td>
                  <td className="pt-2 text-right pr-3 font-display text-xl font-bold tabular-nums">{rangeShort(e.total[0], e.total[1])}</td>
                </tr>
              </tfoot>
            </table>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 text-sm">
              <p className="rounded-2xl bg-mist/60 p-4">GST at 18% applies to most event services and could add up to {inrShort(gstHi)} at the top of this range. Some venues charge different rates on rooms and food.</p>
              <p className="rounded-2xl bg-marigold-soft p-4">These are planning ranges from typical market rates for {e.place.name}, not quotes. Prices move with dates, season and availability. Recheck every line with vendors.</p>
            </div>
            {e.place.caveats?.length ? (
              <div className="mt-6">
                <h3 className="font-semibold">Worth knowing about {e.place.name}</h3>
                <ul className="mt-2 list-disc pl-5 text-muted space-y-1">
                  {e.place.caveats.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            ) : null}
            <div className="mt-6">
              <h3 className="font-semibold">Before you sign anything for a {e.event.name.toLowerCase()}</h3>
              <ul className="mt-2 list-disc pl-5 text-muted space-y-1">
                {e.event.caveats.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          </div>
        ) : (
          <Walkthrough slug={e.event.slug} />
        )}
      </section>
    </div>
  );
}

function Walkthrough({ slug }: { slug: string }) {
  const t = findEventType(slug)!;
  const [done, setDone] = useState<Record<string, boolean>>({});
  const all = t.timeline.flatMap((s) => s.tasks.map((x) => `${s.when}:${x}`));
  const count = all.filter((k) => done[k]).length;
  return (
    <div className="mt-6 grid gap-10 xl:grid-cols-[1fr_1fr]">
      <div>
        <h3 className="font-display text-2xl font-bold">What makes a {t.name.toLowerCase()} succeed</h3>
        <ol className="mt-4 space-y-4">
          {t.successFactors.map((f, i) => (
            <li key={f.title} className="grid grid-cols-[2rem_1fr] gap-2">
              <span className="font-display font-bold text-rani">{i + 1}</span>
              <div>
                <p className="font-semibold">{f.title}</p>
                <p className="text-muted">{f.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <div className="flex items-baseline justify-between">
          <h3 className="font-display text-2xl font-bold">Your timeline</h3>
          <span className="text-sm text-muted">{count} of {all.length} done</span>
        </div>
        <div className="mt-4 space-y-5">
          {t.timeline.map((s) => (
            <div key={s.when}>
              <p className="font-semibold cue-line pl-12">{s.when}</p>
              <ul className="mt-2 space-y-1.5">
                {s.tasks.map((x) => {
                  const k = `${s.when}:${x}`;
                  return (
                    <li key={k}>
                      <label className="flex gap-3 items-start">
                        <input type="checkbox" checked={!!done[k]} onChange={(ev) => setDone((d) => ({ ...d, [k]: ev.target.checked }))} className="h-4 w-4 mt-1 accent-[var(--leaf)]" />
                        <span className={done[k] ? "line-through text-muted" : ""}>{x}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <Link href={`/guides/${t.slug}`} className="inline-block mt-6 font-semibold underline decoration-marigold decoration-2 underline-offset-4">Read the full guide</Link>
      </div>
    </div>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-semibold block mb-1.5">{label}</label>
      {children}
    </div>
  );
}
