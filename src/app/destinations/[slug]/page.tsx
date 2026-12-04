import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, findPlace } from "@/data/places";
import { estimate, defaultBrief, briefToQuery } from "@/lib/estimate";
import { rangeShort } from "@/lib/format";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = findPlace((await params).slug);
  return p ? { title: `Events in ${p.name}`, description: p.summary } : {};
}

const tone: Record<string, string> = {
  getaway: "from-[#23734f] to-[#1d1550]",
  destination: "from-[#c81d65] to-[#2a1f6b]",
  international: "from-[#f3a712] to-[#c81d65]",
};

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = findPlace((await params).slug);
  if (!p || !p.writeup) notFound();
  const kinds = p.kind === "international" ? ["incentive-trip", "offsite", "dealer-meet"] : p.kind === "getaway" ? ["offsite", "dealer-meet", "wedding"] : ["wedding", "offsite", "dealer-meet"];
  const samples = kinds.map((k) => {
    const b = { ...defaultBrief(k), place: p.slug, stay: true };
    if (p.travel !== "local") b.travelling = b.guests;
    return { b, e: estimate(b) };
  });
  return (
    <article>
      <header className={`relative overflow-hidden bg-gradient-to-br ${tone[p.kind] ?? tone.destination} text-white`}>
        <span aria-hidden className="beam absolute -top-20 right-[18%] h-[160%] w-40 bg-gradient-to-b from-white/25 to-transparent blur-2xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24">
          <Link href="/destinations" className="text-sm text-white/75 underline">All destinations</Link>
          <h1 className="display-xl mt-4 text-6xl sm:text-8xl">{p.name}</h1>
          <p className="mt-4 text-xl text-white/85 max-w-2xl">{p.summary}</p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3 max-w-3xl">
            {p.bestMonths && (<div><dt className="text-sm text-white/65">Best months</dt><dd className="font-semibold">{p.bestMonths}</dd></div>)}
            {p.avoid && (<div><dt className="text-sm text-white/65">Avoid</dt><dd className="font-semibold">{p.avoid}</dd></div>)}
            {p.airport && (<div><dt className="text-sm text-white/65">Getting there</dt><dd className="font-semibold">{p.airport}</dd></div>)}
          </dl>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-14 grid gap-12 lg:grid-cols-[1fr_22rem]">
        <div className="prose-ev text-lg max-w-[68ch]">
          {p.writeup.map((para, i) => <p key={i}>{para}</p>)}
          {p.venueTypes?.length ? (
            <>
              <h2>Kinds of venue</h2>
              <ul>{p.venueTypes.map((v) => <li key={v}>{v}</li>)}</ul>
            </>
          ) : null}
          {p.goodFor?.length ? (
            <>
              <h2>Good for</h2>
              <p>{p.goodFor.join(", ")}.</p>
            </>
          ) : null}
          {p.caveats?.length ? (
            <>
              <h2>Caveats</h2>
              <ul>{p.caveats.map((c) => <li key={c}>{c}</li>)}</ul>
            </>
          ) : null}
        </div>
        <aside className="space-y-3 lg:sticky lg:top-20 self-start">
          <h2 className="font-display text-xl font-bold">What it might cost here</h2>
          {samples.map(({ b, e }) => (
            <Link key={b.type} href={`/plan?${briefToQuery(b)}`} className="block rounded-2xl bg-card border border-mist p-4 hover:border-ink/25">
              <span className="text-sm text-muted">{e.event.name}, {b.guests} guests, {b.days} day{b.days > 1 ? "s" : ""}, {b.tier}</span>
              <span className="block font-display text-2xl font-bold mt-1">{rangeShort(e.total[0], e.total[1])}</span>
              <span className="text-sm underline decoration-marigold decoration-2 underline-offset-4">Open and adjust</span>
            </Link>
          ))}
          <p className="text-xs text-muted">Indicative ranges before GST{p.travel !== "local" ? ", including return travel for every guest" : ""}. Recheck with vendors for your dates.</p>
        </aside>
      </div>
    </article>
  );
}
