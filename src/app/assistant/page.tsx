import type { Metadata } from "next";
import AssistantChat from "@/components/AssistantChat";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Planning assistant", description: "Ask an events assistant about costs, destinations, acts, permissions and timelines." };

export default async function AssistantPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  return (
    <>
      <PageHead title="Ask the planning assistant" intro="Costs, places, acts, permissions and timelines. Describe your event in one line and it will build a budget you can open as a full cost sheet." />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 mt-10">
        <div className="rounded-3xl bg-mist/40 border border-mist p-4 sm:p-6">
          <AssistantChat seed={q} />
        </div>
        <p className="mt-4 text-xs text-muted">The assistant gives general planning guidance and indicative ranges. Recheck costs with vendors, and take professional advice on legal, tax or safety questions.</p>
      </div>
    </>
  );
}
