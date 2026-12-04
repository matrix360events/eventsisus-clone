import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "For partners", description: "Venues, vendors, artistes, speakers, planners and territory partners: how partnering with eventsisus works." };

const fees = [
  ["Hotels and venues", "From about 5 to 10% of the venue booking"],
  ["Vendors and suppliers", "From about 15 to 20% of the order"],
  ["Artistes and speakers", "A fixed fee, or from about 10% of the artiste fee"],
  ["Sponsorship", "From about 15 to 20%, where eventsisus originates the sponsor"],
  ["Planners and agencies", "From about 10 to 15% of the planner's fee, plus an optional software subscription"],
];

export default function PartnersPage() {
  return (
    <>
      <PageHead title="Get briefs that already know the budget." intro="Customers on eventsisus size their event before they enquire, and choose who hears about it. List free; pay only when business closes here." >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/partners/join" className="px-6 py-3.5 rounded-full bg-ink text-white font-semibold">Claim your profile</Link>
          <Link href="#territory" className="px-6 py-3.5 rounded-full border border-ink/20 font-semibold hover:bg-mist">Territory partners</Link>
        </div>
      </PageHead>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-16">
        <h2 className="font-display text-3xl font-bold">How it works</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-4">
          {[
            ["Claim your profile", "Tell us what you do, where and for whom. Profiles start on our internal panel."],
            ["Get verified", "We check your work and references. Light, sound and LED partners also pass a technical validation. Artistes, performers and AV crews can list straight away."],
            ["Receive chosen briefs", "Customers pick you, or approve you from a suggested list. You see the brief, guests, dates and indicative budget."],
            ["Grow visibility", "Your profile becomes more visible as you complete events and collect reviews. No one can pay to rank higher."],
          ].map(([t, b], i) => (
            <li key={t}>
              <span className="font-display font-bold text-rani text-sm">Step {i + 1}</span>
              <h3 className="font-display text-xl font-bold mt-1">{t}</h3>
              <p className="text-muted mt-2">{b}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="fees" className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 scroll-mt-24">
        <div className="rounded-3xl bg-card border border-mist p-6 sm:p-8">
          <h2 className="font-display text-3xl font-bold">Partner fees</h2>
          <p className="text-muted mt-1 max-w-2xl">Listing is free. A commission applies only to business that closes through eventsisus. The ranges below are indicative minimums; your rate and when it applies are set in your partner agreement.</p>
          <table className="mt-6 w-full text-left">
            <caption className="sr-only">Indicative partner commission</caption>
            <thead className="text-sm text-muted"><tr><th scope="col" className="font-normal pb-2">Partner</th><th scope="col" className="font-normal pb-2">Indicative commission</th></tr></thead>
            <tbody className="divide-y divide-mist">
              {fees.map(([a, b]) => (
                <tr key={a}><th scope="row" className="py-3 pr-4 font-semibold">{a}</th><td className="py-3">{b}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="territory" className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 scroll-mt-24">
        <div className="rounded-[2rem] bg-night text-white p-7 sm:p-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] relative overflow-hidden">
          <div aria-hidden className="beam absolute -top-16 right-[30%] h-[150%] w-40 bg-gradient-to-b from-marigold/30 to-transparent blur-2xl" />
          <div className="relative">
            <h2 className="font-display text-4xl sm:text-5xl font-bold">Become a territory partner</h2>
            <p className="mt-4 text-white/80 text-lg leading-relaxed">We are building an all-India network of territory partners who know their city's venues, vendors and event buyers. You bring partners and customers onto eventsisus and earn on the business that flows through your territory.</p>
          </div>
          <ul className="relative space-y-4 text-white/85">
            <li><strong className="text-white">Who it suits:</strong> event professionals, hospitality and sales people with strong local networks.</li>
            <li><strong className="text-white">What you do:</strong> onboard and support local partners, and represent eventsisus to local buyers.</li>
            <li><strong className="text-white">How you earn:</strong> a share of platform revenue from your territory, set out in the territory agreement.</li>
            <li><Link href="/partners/join?type=territory" className="inline-flex mt-2 px-6 py-3.5 rounded-full bg-marigold text-ink font-semibold">Apply for a territory</Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}
