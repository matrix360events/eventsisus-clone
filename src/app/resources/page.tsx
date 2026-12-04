import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import PageHead from "@/components/PageHead";
import MemberForm from "@/components/MemberForm";
import { resources } from "@/data/resources";

export const metadata: Metadata = { title: "Planning documents", description: "Sample estimates, run-of-show and comparison templates, free for registered planners." };

export default async function ResourcesPage() {
  const member = (await cookies()).get("evs_member")?.value;
  return (
    <>
      <PageHead title="Planning documents" intro="The working documents producers use: a worked estimate, a run-of-show, a destination scoring sheet, a wedding workbook and a vendor briefing checklist. Free once you tell us a little about your event." />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-12 grid gap-10 lg:grid-cols-[1fr_1fr] items-start">
        <ul className="space-y-3">
          {resources.map((r) => (
            <li key={r.slug}>
              {member ? (
                <Link href={`/resources/${r.slug}`} className="block rounded-2xl bg-card border border-mist p-5 hover:border-ink/25">
                  <span className="font-display text-xl font-bold">{r.title}</span>
                  <span className="block text-muted mt-1">{r.summary}</span>
                  <span className="block text-sm mt-2 font-semibold underline decoration-marigold decoration-2 underline-offset-4">Open</span>
                </Link>
              ) : (
                <div className="rounded-2xl bg-card border border-mist p-5">
                  <span className="font-display text-xl font-bold">{r.title}</span>
                  <span className="block text-muted mt-1">{r.summary}</span>
                  <span className="block text-sm text-muted mt-2">{r.forWho}. {r.pages}.</span>
                </div>
              )}
            </li>
          ))}
          <li className="rounded-2xl border border-dashed border-ink/25 p-5 text-muted">Full proposal packs for corporate events are coming next, for registered members.</li>
        </ul>
        <div className="lg:sticky lg:top-20 rounded-3xl bg-marigold-soft p-6 sm:p-8">
          {member ? (
            <>
              <h2 className="font-display text-3xl font-bold">Unlocked</h2>
              <p className="mt-2 text-ink/80">Open any document on the left. Each one prints cleanly or saves as a PDF from your browser.</p>
              <Link href="/plan" className="inline-flex mt-5 px-5 py-3 rounded-full bg-ink text-white font-semibold">Build your own cost sheet</Link>
            </>
          ) : (
            <>
              <h2 className="font-display text-3xl font-bold">Unlock all five</h2>
              <p className="mt-2 mb-6 text-ink/80">Register your event in a minute. The documents open on this browser straight away.</p>
              <MemberForm />
            </>
          )}
        </div>
      </div>
    </>
  );
}
