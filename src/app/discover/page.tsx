import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { talent, supplierCategories } from "@/data/talent";
import { rangeShort } from "@/lib/format";

export const metadata: Metadata = { title: "Talent and partners", description: "Indicative fee bands for artistes and speakers, and the partner categories on eventsisus." };

const groups = ["Music", "Performance", "Comedy and hosting", "Speakers"] as const;

export default function DiscoverPage() {
  return (
    <>
      <PageHead title="Acts, speakers and the people behind the show" intro="What different kinds of artistes and speakers typically charge, and the partners you can brief on eventsisus." />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-12">
        <section id="artistes" className="scroll-mt-24">
          <h2 className="font-display text-3xl font-bold">Artiste and speaker fee bands</h2>
          <p className="text-muted mt-1 max-w-2xl">Per show or appearance, before travel, stay, rider and GST. Fees move with the date, city and how well known the act is.</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            {groups.map((g) => (
              <div key={g}>
                <h3 className="font-display text-xl font-bold cue-line pl-12">{g}</h3>
                <ul className="mt-4 divide-y divide-mist border-y border-mist">
                  {talent.filter((t) => t.group === g).map((t) => (
                    <li key={t.slug} className="py-4 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
                      <span className="font-semibold">{t.name}</span>
                      <span className="tabular-nums text-right whitespace-nowrap">{rangeShort(t.band[0], t.band[1])}</span>
                      <span className="text-sm text-muted col-span-2">Good for {t.goodFor.toLowerCase()}. {t.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="font-display text-3xl font-bold">Partner directory</h2>
          <p className="text-muted mt-1 max-w-2xl">Profiles are being verified and go live category by category. Until your city and category has listings, ask us to suggest matches: you will see who would receive your brief before anything is shared.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {supplierCategories.map((c) => (
              <li key={c.name} className="rounded-2xl border border-mist bg-card p-5">
                <span className="font-semibold">{c.name}</span>
                <span className="block text-sm text-muted mt-1">{c.note}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/enquire?routing=match" className="px-5 py-3 rounded-full bg-ink text-white font-semibold">Ask for suggested partners</Link>
            <Link href="/partners/join" className="px-5 py-3 rounded-full border border-ink/20 font-semibold hover:bg-mist">Claim your profile</Link>
          </div>
        </section>
      </div>
    </>
  );
}
