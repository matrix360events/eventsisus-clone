import type { Metadata } from "next";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Terms of use" };

export default function Terms() {
  return (
    <>
      <PageHead title="Terms of use" intro="Draft for review before launch." />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 mt-10 prose-ev text-lg">
        <h2>Indicative information</h2>
        <p>Costs, fee bands, timelines and destination information on eventsisus are general planning guidance. They are not quotes, offers or professional advice. Confirm all prices and terms directly with providers.</p>
        <h2>Providers</h2>
        <p>Contracts for event services are between you and the provider you choose. eventsisus helps you find, brief and compare providers. Where you engage eventsisus to manage an event, a separate agreement sets out the scope and the planning fee.</p>
        <h2>Neutrality</h2>
        <p>eventsisus is operated by Matrix 360 Pvt Ltd. Matrix Events, a separately operated division of the same group, is a listed planning provider and receives no preference in search or routing.</p>
        <h2>Acceptable use</h2>
        <p>Do not submit false briefs, misuse provider contact details or attempt to disrupt the platform.</p>
      </div>
    </>
  );
}
