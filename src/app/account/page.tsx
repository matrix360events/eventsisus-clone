import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import PageHead from "@/components/PageHead";
import MemberForm from "@/components/MemberForm";

export const metadata: Metadata = { title: "Your planning desk" };

export default async function AccountPage() {
  const member = (await cookies()).get("evs_member")?.value;
  return (
    <>
      <PageHead title="Your planning desk" intro={member ? "Your event is registered on this browser." : "Register your event once to unlock the planning documents and keep your briefs together."} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 mt-10">
        {member ? (
          <div className="grid gap-4 sm:grid-cols-3">
            <Link href="/plan" className="rounded-3xl bg-ink text-white p-6"><span className="font-display text-xl font-bold">Cost sheet builder</span><span className="block text-white/70 mt-1 text-sm">Build and share your budget</span></Link>
            <Link href="/resources" className="rounded-3xl bg-marigold-soft p-6"><span className="font-display text-xl font-bold">Planning documents</span><span className="block text-ink/70 mt-1 text-sm">All five unlocked</span></Link>
            <Link href="/enquire" className="rounded-3xl bg-card border border-mist p-6"><span className="font-display text-xl font-bold">Send a brief</span><span className="block text-muted mt-1 text-sm">To the providers you choose</span></Link>
            <p className="sm:col-span-3 text-sm text-muted">Member reference {member}. Saved briefs and sign-in across devices arrive with full accounts.</p>
          </div>
        ) : (
          <div className="rounded-3xl bg-card border border-mist p-6 sm:p-8"><MemberForm source="account" /></div>
        )}
      </div>
    </>
  );
}
