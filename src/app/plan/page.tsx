import type { Metadata } from "next";
import Planner from "@/components/Planner";
import { briefFromQuery } from "@/lib/estimate";

export const metadata: Metadata = {
  title: "Plan and cost your event",
  description: "Build an indicative, line-by-line cost sheet for any event in India or abroad, with a timeline and the caveats that matter.",
};

export default async function PlanPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const brief = briefFromQuery(await searchParams);
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-10">
      <h1 className="display-xl text-5xl sm:text-6xl">Plan and cost your event</h1>
      <p className="mt-3 text-muted text-lg max-w-2xl">Change anything on the left. The sheet updates as you go, and the link always holds your latest version.</p>
      <div className="mt-8">
        <Planner initial={brief} />
      </div>
    </div>
  );
}
