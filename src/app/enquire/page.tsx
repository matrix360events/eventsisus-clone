import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import EnquiryForm from "@/components/EnquiryForm";
import { briefFromQuery } from "@/lib/estimate";

export const metadata: Metadata = { title: "Send a brief", description: "Send your event brief to the providers you choose, or ask for suggestions you approve first." };

export default async function EnquirePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const brief = briefFromQuery(sp);
  const routing = sp.routing === "match" ? "match" : "chosen";
  const topic = typeof sp.topic === "string" ? sp.topic : undefined;
  return (
    <>
      <PageHead title="Send your brief" intro="One clear brief, sent only where you choose. Providers answer the same questions, so you can compare proposals properly." />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-10">
        <EnquiryForm initial={brief} initialRouting={routing} topic={topic} />
      </div>
    </>
  );
}
