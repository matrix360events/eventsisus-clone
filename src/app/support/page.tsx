import type { Metadata } from "next";
import Image from "next/image";
import CallbackForm from "@/components/CallbackForm";

export const metadata: Metadata = { title: "Talk to a producer", description: "Planning support from Matrix Events, video consultations and an event-day emergency desk." };

export default function SupportPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-10 sm:pt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
        <div>
          <p className="inline-block rounded-full bg-mist px-3 py-1 text-sm text-muted">Planning support from Matrix Events, founding planning provider</p>
          <h1 className="display-xl mt-4 text-5xl sm:text-7xl">Talk your event through with a producer.</h1>
          <p className="mt-5 text-muted text-lg leading-relaxed max-w-xl">
            Get an experienced producer's view on your plan, your budget or a tricky vendor, on a call or a video consultation. If you want the whole event run for you, the planning fee is 15 to 20% of the managed spend, with a minimum fee.
          </p>
          <p className="mt-4 text-sm text-muted max-w-xl">Matrix Events is a separately operated division of Matrix 360 Pvt Ltd, which operates eventsisus. You are free to choose any other planner on the platform; your choice does not change what you see elsewhere on eventsisus.</p>
        </div>
        <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden">
          <Image src="/img/group-shanghai.webp" alt="A corporate group on an overseas incentive trip" fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 grid gap-6 lg:grid-cols-2">
        <div id="producer" className="rounded-3xl bg-card border border-mist p-6 sm:p-8 scroll-mt-24">
          <h2 className="font-display text-3xl font-bold">Request a call</h2>
          <p className="text-muted mt-1 mb-5">A producer calls you back to talk through your event.</p>
          <CallbackForm kind="producer" />
        </div>
        <div id="video" className="rounded-3xl bg-card border border-mist p-6 sm:p-8 scroll-mt-24">
          <h2 className="font-display text-3xl font-bold">Video consultation</h2>
          <p className="text-muted mt-1 mb-5">Share your screen, your venue options or your cost sheet and plan it together.</p>
          <CallbackForm kind="video" />
        </div>
      </section>

      <section id="emergency" className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 scroll-mt-24">
        <div className="rounded-[2rem] bg-rani text-white p-6 sm:p-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="font-display text-4xl font-bold">Event-day emergency desk</h2>
            <p className="mt-3 text-white/85 leading-relaxed">A vendor has not turned up, equipment has failed, an artiste has cancelled or the weather has turned. Tell us where you are and what you need. A producer calls you back to help source a replacement.</p>
            <ul className="mt-5 space-y-2 text-white/85 text-sm list-disc pl-5">
              <li>Keep the venue manager informed while you wait.</li>
              <li>Note what was contracted and what failed, with times.</li>
              <li>Hold payment to the vendor who let you down until it is sorted.</li>
              <li>For injuries or safety risks, call 112 first.</li>
            </ul>
          </div>
          <CallbackForm kind="emergency" dark />
        </div>
      </section>
    </>
  );
}
