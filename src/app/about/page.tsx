import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "How we work", description: "Who operates eventsisus, how enquiries are routed and how we stay neutral." };

export default function AboutPage() {
  return (
    <>
      <PageHead title="A planning platform that works for the person planning." intro="eventsisus exists so anyone planning an event in India can see what it really takes, and choose who to work with, before money changes hands." />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 mt-12 prose-ev text-lg">
        <h2>Who runs eventsisus</h2>
        <p>eventsisus is operated by Matrix 360 Pvt Ltd. The same group has a separately operated events division, Matrix Events, which is the founding planning provider on the platform. Matrix Events appears in a clearly labelled planning-support section and as a listed provider. It gets no preference in search, suggestions or routing, and it sees no enquiry you have not sent to it.</p>
        <h2>How your brief is routed</h2>
        <ul>
          <li>By default, your brief goes only to the providers you select.</li>
          <li>If you ask for suggestions, we shortlist providers that fit and show you the list. Nothing is shared until you approve it.</li>
          <li>We never sell your contact details or auction your enquiry.</li>
        </ul>
        <h2>How eventsisus earns</h2>
        <p>Planning tools are free. If you ask us to manage the whole event, there is a planning fee. Partners pay a commission only on business that closes through the platform. There is no paid placement. <Link href="/pricing" className="underline">See pricing</Link>.</p>
        <h2>About the numbers</h2>
        <p>Every cost on eventsisus is an indicative planning range built from typical market rates for the city and the level of event. They are a starting point for budgeting and negotiation, not quotes. Prices move with dates, season and availability, so recheck every line with vendors.</p>
        <h2>Partners</h2>
        <p>Venues, vendors, artistes, speakers and planners join free. Profiles start on our internal panel and become visible as they are verified and complete events. Light, sound and LED partners are validated technically before going live. <Link href="/partners" className="underline">Partner with us</Link>.</p>
      </div>
    </>
  );
}
