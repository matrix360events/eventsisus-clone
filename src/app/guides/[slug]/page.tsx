import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eventTypes, findEventType } from "@/data/eventTypes";
import { estimate, defaultBrief, briefToQuery } from "@/lib/estimate";
import { rangeShort } from "@/lib/format";

export function generateStaticParams() {
  return eventTypes.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = findEventType((await params).slug);
  return e ? { title: `${e.name}: a planning guide`, description: e.oneLine } : {};
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const t = findEventType((await params).slug);
  if (!t) notFound();
  const b = defaultBrief(t.slug);
  const e = estimate(b);
  return (
    <article className="mx-auto max-w-7xl px-4 sm:px-6 pt-10 sm:pt-14">
      <Link href="/guides" className="text-sm text-muted underline">All guides</Link>
      <h1 className="display-xl mt-4 text-5xl sm:text-7xl max-w-4xl">{t.name}</h1>
      <p className="mt-4 text-muted text-xl max-w-2xl">{t.oneLine}</p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_20rem]">
        <div>
          <h2 className="font-display text-3xl font-bold">What to get right</h2>
          <ol className="mt-6 space-y-6">
            {t.successFactors.map((f, i) => (
              <li key={f.title} className="grid grid-cols-[2.5rem_1fr] gap-3">
                <span className="font-display text-2xl font-bold text-rani">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-lg">{f.title}</h3>
                  <p className="text-muted leading-relaxed mt-1">{f.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="font-display text-3xl font-bold mt-14">Timeline</h2>
          <ol className="mt-6 border-l-2 border-mist ml-2">
            {t.timeline.map((s) => (
              <li key={s.when} className="relative pl-8 pb-8 last:pb-0">
                <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-gradient-to-br from-marigold to-rani" aria-hidden />
                <h3 className="font-semibold text-lg">{s.when}</h3>
                <ul className="mt-2 list-disc pl-5 text-muted space-y-1">
                  {s.tasks.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </li>
            ))}
          </ol>

          <h2 className="font-display text-3xl font-bold mt-14">Caveats</h2>
          <ul className="mt-4 space-y-3">
            {t.caveats.map((c) => (
              <li key={c} className="rounded-2xl bg-marigold-soft p-4">{c}</li>
            ))}
          </ul>
        </div>

        <aside className="lg:sticky lg:top-20 self-start rounded-3xl bg-ink text-white p-6">
          <p className="text-white/70 text-sm">A typical {t.name.toLowerCase()} for {b.guests.toLocaleString("en-IN")} guests over {b.days} day{b.days > 1 ? "s" : ""} in {e.place.name}, {b.tier}</p>
          <p className="font-display text-3xl font-extrabold mt-2">{rangeShort(e.total[0], e.total[1])}</p>
          <p className="text-white/60 text-xs mt-1">Indicative, before GST. Recheck with vendors.</p>
          <Link href={`/plan?${briefToQuery(b)}`} className="mt-5 block text-center px-5 py-3 rounded-full bg-marigold text-ink font-semibold">Cost my version</Link>
          <Link href={`/assistant?q=${encodeURIComponent(`What makes a ${t.name.toLowerCase()} work?`)}`} className="mt-2 block text-center px-5 py-3 rounded-full border border-white/25 font-semibold hover:bg-white/10">Ask the assistant</Link>
        </aside>
      </div>
    </article>
  );
}
