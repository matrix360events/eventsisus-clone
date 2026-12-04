import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { audiences, findAudience } from "@/data/audiences";
import { findEventType } from "@/data/eventTypes";
import Composer from "@/components/Composer";

export function generateStaticParams() {
  return audiences.map((a) => ({ audience: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ audience: string }> }): Promise<Metadata> {
  const a = findAudience((await params).audience);
  return a ? { title: `For ${a.name.toLowerCase()}`, description: a.sub } : {};
}

export default async function AudiencePage({ params }: { params: Promise<{ audience: string }> }) {
  const a = findAudience((await params).audience);
  if (!a) notFound();
  const types = a.eventTypes.map((s) => findEventType(s)).filter(Boolean);
  return (
    <>
      <section className="relative bg-night text-white overflow-hidden">
        <Image src={a.image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-night/40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="rise">
            <p className="text-marigold font-semibold">For {a.name.toLowerCase()}</p>
            <h1 className="display-xl mt-3 text-5xl sm:text-7xl">{a.headline}</h1>
            <p className="mt-5 text-lg text-white/80 max-w-xl leading-relaxed">{a.sub}</p>
            {a.partner && (
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={a.help[0].href} className="px-6 py-3.5 rounded-full bg-marigold text-ink font-semibold">{a.help[0].cta}</Link>
                <Link href="/partners" className="px-6 py-3.5 rounded-full border border-white/30 font-semibold hover:bg-white/10">How partnering works</Link>
              </div>
            )}
          </div>
          {!a.partner && a.example && (
            <div className="rise" style={{ animationDelay: "150ms" }}>
              <Composer initial={a.example} suggestions={a.suggestions} />
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-20">
        <h2 className="font-display text-4xl font-bold max-w-2xl">{a.partner ? "What changes when you join" : "What we hear most, and how eventsisus helps"}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {a.worries.map((w) => (
            <div key={w.title}>
              <h3 className="font-display text-2xl font-bold cue-line pl-12">{w.title}</h3>
              <p className="mt-3 text-muted leading-relaxed">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-20">
        <div className={`grid gap-4 ${a.help.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {a.help.map((h, i) => (
            <Link key={h.href} href={h.href} className={`rounded-3xl p-7 flex flex-col justify-between min-h-56 ${i === 0 ? "bg-ink text-white" : "bg-card border border-mist hover:border-ink/25"}`}>
              <div>
                <h3 className="font-display text-2xl font-bold">{h.title}</h3>
                <p className={`mt-2 ${i === 0 ? "text-white/75" : "text-muted"}`}>{h.body}</p>
              </div>
              <span className={`mt-6 font-semibold underline decoration-2 underline-offset-4 ${i === 0 ? "decoration-marigold" : "decoration-rani"}`}>{h.cta}</span>
            </Link>
          ))}
        </div>
      </section>

      {types.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-20">
          <h2 className="font-display text-3xl font-bold">Guides for the events you run</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {types.map((t) => (
              <li key={t!.slug}>
                <Link href={`/guides/${t!.slug}`} className="block rounded-2xl border border-mist bg-card p-5 hover:border-ink/25">
                  <span className="font-semibold">{t!.name}</span>
                  <span className="block text-sm text-muted mt-1">{t!.oneLine}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
