import type { Metadata } from "next";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Privacy notice" };

export default function Privacy() {
  return (
    <>
      <PageHead title="Privacy notice" intro="Draft for review before launch. Plain-language summary of how eventsisus handles your information." />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 mt-10 prose-ev text-lg">
        <h2>What we collect</h2>
        <p>Details you give us in forms: your name, mobile number, email, city and your event brief. Questions you ask the planning assistant. Basic technical data such as pages visited.</p>
        <h2>How we use it</h2>
        <ul>
          <li>To send your brief to the providers you choose or approve.</li>
          <li>To call you back when you ask for a producer, a video consultation or emergency help.</li>
          <li>To unlock planning documents and tailor what we send you.</li>
          <li>To improve the planner and the assistant.</li>
        </ul>
        <h2>Who sees it</h2>
        <p>Only the providers you select or approve receive your brief and contact details. We do not sell your information. Service providers that host the platform process data on our behalf.</p>
        <h2>Your choices</h2>
        <p>You can ask us to correct or delete your information at any time. Contact details for privacy requests will be published here before launch.</p>
        <p className="text-sm text-muted">Operated by Matrix 360 Pvt Ltd. This notice will be finalised under the Digital Personal Data Protection Act, 2023 before launch.</p>
      </div>
    </>
  );
}
