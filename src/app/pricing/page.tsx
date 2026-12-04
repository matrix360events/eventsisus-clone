import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Pricing", description: "Free planning tools for customers. A planning fee only if you want the whole event managed. Partners pay only on business that closes." };

export default function PricingPage() {
  return (
    <>
      <PageHead title="Free to plan. Pay only for what gets done." intro="Customers never pay to use the planner, the assistant or the guides. Money changes hands only when an event is actually delivered." />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 mt-12 grid gap-5 lg:grid-cols-3">
        <div className="rounded-3xl bg-card border border-mist p-7">
          <h2 className="font-display text-2xl font-bold">Plan it yourself</h2>
          <p className="font-display text-5xl font-extrabold mt-4">Free</p>
          <ul className="mt-6 space-y-2 text-muted">
            <li>Cost sheet builder and estimates</li>
            <li>Planning assistant</li>
            <li>Guides, destinations and fee bands</li>
            <li>Planning documents after you register</li>
            <li>Send briefs to providers you choose</li>
          </ul>
          <Link href="/plan" className="inline-flex mt-8 px-5 py-3 rounded-full border border-ink/20 font-semibold hover:bg-mist">Start planning</Link>
        </div>
        <div className="rounded-3xl bg-ink text-white p-7 lg:-mt-4 lg:mb-4">
          <h2 className="font-display text-2xl font-bold">Have it managed</h2>
          <p className="font-display text-5xl font-extrabold mt-4">15 to 20%</p>
          <p className="text-white/70 mt-1">of the managed spend, with a minimum fee</p>
          <ul className="mt-6 space-y-2 text-white/80">
            <li>A producer runs the event end to end</li>
            <li>Vendor sourcing, negotiation and contracts</li>
            <li>One point of contact, on the day and before</li>
            <li>Reconciled bills against the agreed budget</li>
          </ul>
          <Link href="/support" className="inline-flex mt-8 px-5 py-3 rounded-full bg-marigold text-ink font-semibold">Talk to a producer</Link>
        </div>
        <div className="rounded-3xl bg-card border border-mist p-7">
          <h2 className="font-display text-2xl font-bold">For partners</h2>
          <p className="font-display text-5xl font-extrabold mt-4">Free to list</p>
          <p className="text-muted mt-1">Commission only on business that closes here</p>
          <ul className="mt-6 space-y-2 text-muted">
            <li>Venues, vendors, artistes and speakers</li>
            <li>Planners and agencies, with optional software</li>
            <li>Territory partners across India</li>
          </ul>
          <Link href="/partners#fees" className="inline-flex mt-8 px-5 py-3 rounded-full border border-ink/20 font-semibold hover:bg-mist">See partner fees</Link>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 sm:px-6 mt-16 space-y-6">
        <h2 className="font-display text-3xl font-bold">Questions people ask</h2>
        {[
          ["Do providers pay to appear higher?", "No. There is no paid placement. Fit for your brief decides who is suggested, and you approve any suggestion before your brief is shared."],
          ["Is the planning fee charged on GST and taxes?", "The fee is calculated on the managed event spend, as set out in your agreement. GST applies to the fee itself."],
          ["Who is Matrix Events?", "Matrix Events is a separately operated division of Matrix 360 Pvt Ltd, which also operates eventsisus. It is the founding planning provider and is shown in a labelled planning-support section. It gets no preference in search or routing."],
          ["Are the costs on the site quotes?", "No. They are indicative planning ranges from typical market rates. Always recheck with vendors for your dates."],
        ].map(([q, a]) => (
          <details key={q} className="rounded-2xl bg-card border border-mist p-5 group">
            <summary className="font-semibold cursor-pointer">{q}</summary>
            <p className="mt-2 text-muted">{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
