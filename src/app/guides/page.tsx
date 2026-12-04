import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { eventTypes, families } from "@/data/eventTypes";

export const metadata: Metadata = { title: "Event guides", description: "What makes each kind of event succeed, with week-by-week timelines and the caveats people learn too late." };

export default function GuidesPage() {
  return (
    <>
      <PageHead title="What makes an event work" intro="Guided walkthroughs for the events people plan most: what to get right, a week-by-week timeline and the caveats people learn too late." />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-12 space-y-14">
        {families.map((f) => (
          <section key={f}>
            <h2 className="font-display text-3xl font-bold">{f}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {eventTypes.filter((e) => e.family === f).map((e) => (
                <li key={e.slug}>
                  <Link href={`/guides/${e.slug}`} className="group block h-full rounded-2xl border border-mist bg-card p-5 hover:border-ink/25">
                    <span className="font-display text-xl font-bold group-hover:text-rani">{e.name}</span>
                    <span className="block text-muted mt-2">{e.oneLine}</span>
                    <span className="block text-sm text-muted mt-3">{e.successFactors.length} things to get right, {e.timeline.length}-stage timeline</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
