import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { findResource, type Block } from "@/data/resources";
import MemberForm from "@/components/MemberForm";
import PrintButton from "@/components/PrintButton";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const r = findResource((await params).slug);
  return r ? { title: r.title, description: r.summary } : {};
}

function Render({ b }: { b: Block }) {
  if (b.kind === "p") return <p>{b.text}</p>;
  if (b.kind === "h") return <h2>{b.text}</h2>;
  if (b.kind === "list") return <ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>;
  return (
    <div className="overflow-x-auto my-6">
      <table className="w-full text-left text-base border-collapse">
        <thead><tr>{b.head.map((h) => <th key={h} scope="col" className="border-b-2 border-ink py-2 pr-4 font-semibold whitespace-nowrap">{h}</th>)}</tr></thead>
        <tbody>{b.rows.map((r, i) => <tr key={i} className="border-b border-mist">{r.map((c, j) => <td key={j} className="py-2.5 pr-4 align-top">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export const dynamic = "force-dynamic";

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const r = findResource((await params).slug);
  if (!r) notFound();
  const member = (await cookies()).get("evs_member")?.value;
  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-10 sm:pt-14">
      <Link href="/resources" className="text-sm text-muted underline no-print">All planning documents</Link>
      <h1 className="display-xl mt-4 text-4xl sm:text-6xl">{r.title}</h1>
      <p className="mt-3 text-muted text-lg">{r.summary}</p>
      {member ? (
        <>
          <div className="mt-4 no-print"><PrintButton /></div>
          <div className="prose-ev mt-8 text-lg">{r.blocks.map((b, i) => <Render key={i} b={b} />)}</div>
          <p className="mt-10 text-sm text-muted border-t border-mist pt-4">eventsisus planning document. Figures are indicative planning ranges, not quotes; recheck with vendors for your dates.</p>
        </>
      ) : (
        <div className="mt-10 rounded-3xl bg-marigold-soft p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">Register your event to open this document</h2>
          <p className="mt-1 mb-6 text-ink/80">It takes a minute, and unlocks every planning document on this browser.</p>
          <MemberForm source={`resource:${r.slug}`} />
        </div>
      )}
    </article>
  );
}
