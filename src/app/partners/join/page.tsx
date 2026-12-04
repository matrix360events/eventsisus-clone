import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import PartnerForm from "@/components/PartnerForm";

export const metadata: Metadata = { title: "Claim your profile", description: "Join eventsisus as a venue, vendor, artiste, planner or territory partner." };

export default async function JoinPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  return (
    <>
      <PageHead title="Claim your profile" intro="Free to list. Tell us about your work and we will set up your profile with you." />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 mt-10">
        <PartnerForm initialKind={type ?? "vendor"} />
      </div>
    </>
  );
}
