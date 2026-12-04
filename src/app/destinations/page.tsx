import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Postcard from "@/components/Postcard";
import { destinations, cities } from "@/data/places";
import Link from "next/link";

export const metadata: Metadata = { title: "Destinations for events", description: "Where to hold offsites, weddings, dealer meets and incentive trips: seasons, access, venue types and caveats." };

const groups = [
  { kind: "getaway", title: "Weekend getaways from Kolkata", intro: "Close enough to drive, far enough to switch off." },
  { kind: "destination", title: "Destinations in India", intro: "Palaces, beaches, backwaters and hills for weddings, offsites and dealer meets." },
  { kind: "international", title: "Short-haul abroad", intro: "Four to six hours from most Indian metros, and a big reward for the people who go." },
];

export default function DestinationsPage() {
  return (
    <>
      <PageHead title="Where should it happen?" intro="Write-ups on the places Indian groups go most: when to go, how to get there, what kind of venues they have and what to watch for." />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-12 space-y-16">
        {groups.map((g) => {
          const list = destinations.filter((d) => d.kind === g.kind);
          if (!list.length) return null;
          return (
            <section key={g.kind}>
              <h2 className="font-display text-3xl font-bold">{g.title}</h2>
              <p className="text-muted mt-1">{g.intro}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((p) => <Postcard key={p.slug} place={p} />)}
              </div>
            </section>
          );
        })}
        <section className="rounded-3xl bg-mist/50 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">Planning in a city?</h2>
          <p className="text-muted mt-1">The cost sheet adjusts for local rates in these cities.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {cities.map((c) => (
              <Link key={c.slug} href={`/plan?p=${c.slug}`} className="rounded-full bg-card border border-mist px-4 py-2 text-sm hover:border-ink/30">{c.name}</Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
