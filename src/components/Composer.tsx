"use client";
import Link from "next/link";
import { useMemo, useState, useDeferredValue } from "react";
import { parseEventText } from "@/lib/parse";
import { estimate, briefToQuery } from "@/lib/estimate";
import { rangeShort, inrShort } from "@/lib/format";

const examples = [
  "My daughter's wedding in Kolkata for 500 guests in February",
  "Dealer meet for 300 people in Udaipur, 2 days, premium",
  "Team offsite for 40 people at Mandarmani, 2 nights",
  "College fest for 3000 students, 2 days, simple budget",
  "Incentive trip to Bali for 80 top performers, 4 days",
];

export default function Composer({ initial = examples[1], suggestions = examples }: { initial?: string; suggestions?: string[] }) {
  const [text, setText] = useState(initial);
  const deferred = useDeferredValue(text);
  const result = useMemo(() => {
    if (deferred.trim().length < 6) return null;
    const p = parseEventText(deferred);
    const e = estimate(p.brief);
    return { p, e };
  }, [deferred]);

  const top = result ? result.e.lines.filter((l) => l.included).sort((a, b) => b.hi - a.hi).slice(0, 5) : [];
  const maxHi = top[0]?.hi ?? 1;
  const q = result ? briefToQuery(result.e.brief) : "";

  return (
    <div className="grid gap-5">
      <div className="rounded-3xl bg-white/[0.06] ring-1 ring-white/15 p-2 focus-within:ring-marigold/70 transition-shadow">
        <label htmlFor="composer" className="sr-only">Describe your event</label>
        <textarea
          id="composer"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          className="w-full resize-none bg-transparent px-4 pt-3 pb-2 text-white text-lg sm:text-xl leading-snug placeholder:text-white/40 outline-none"
          placeholder="Describe the event: who, how many, where, when"
        />
        <div className="flex flex-wrap items-center gap-2 px-3 pb-2">
          {suggestions
            .filter((x) => x !== text)
            .slice(0, 3)
            .map((x) => (
              <button key={x} onClick={() => setText(x)} className="text-xs sm:text-sm text-white/70 hover:text-white px-3 py-1.5 rounded-full bg-white/[0.07] hover:bg-white/[0.14]">
                {x.length > 42 ? x.slice(0, 40) + "…" : x}
              </button>
            ))}
        </div>
      </div>

      {result ? (
        <div className="rounded-3xl bg-paper text-ink p-5 sm:p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]" aria-live="polite">
          <div className="flex flex-wrap gap-2">
            {result.p.chips.map((c) => (
              <span
                key={c.label}
                className={`text-sm rounded-full px-3 py-1 ${c.guessed ? "border border-dashed border-ink/30 text-muted" : "bg-mist text-ink"}`}
                title={c.guessed ? "Assumed. Say it in your sentence or change it in the planner." : undefined}
              >
                <span className="text-muted">{c.label} </span>
                {c.value}
                {c.guessed && <span className="sr-only"> (assumed)</span>}
              </span>
            ))}
          </div>
          <div className="mt-5 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-end">
            <div>
              <p className="text-sm text-muted">Indicative budget before GST</p>
              <p className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight leading-none mt-1">{rangeShort(result.e.total[0], result.e.total[1])}</p>
              <p className="text-sm text-muted mt-2">About {rangeShort(result.e.perGuest[0], result.e.perGuest[1])} per guest</p>
            </div>
            <ul className="space-y-2" aria-label="Largest cost lines">
              {top.map((l) => (
                <li key={l.key} className="grid grid-cols-[minmax(0,9.5rem)_1fr_auto] items-center gap-3 text-sm">
                  <span className="truncate">{l.label}</span>
                  <span className="h-2 rounded-full bg-mist overflow-hidden">
                    <span className="block h-full rounded-full bg-gradient-to-r from-marigold to-rani" style={{ width: `${Math.max(6, (l.hi / maxHi) * 100)}%` }} />
                  </span>
                  <span className="tabular-nums text-muted">{inrShort(l.hi)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/plan?${q}`} className="px-5 py-3 rounded-full bg-ink text-white font-semibold hover:bg-night-2">
              Open the full cost sheet
            </Link>
            <Link href={`/enquire?${q}`} className="px-5 py-3 rounded-full border border-ink/20 font-semibold hover:bg-mist">
              Send this brief to providers
            </Link>
          </div>
          <p className="mt-4 text-xs text-muted">Planning ranges from typical market rates, not quotes. Recheck every line with vendors for your dates.</p>
        </div>
      ) : (
        <p className="text-white/60">Write a line about your event to see what it takes.</p>
      )}
    </div>
  );
}
