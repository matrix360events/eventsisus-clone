import Image from "next/image";
import Link from "next/link";
import Composer from "@/components/Composer";
import Postcard from "@/components/Postcard";
import { audiences } from "@/data/audiences";
import { destinations } from "@/data/places";

export default function Home() {
  const customers = audiences.filter((a) => !a.partner);
  const partners = audiences.filter((a) => a.partner);
  const featured = ["mandarmani", "udaipur", "goa", "dubai", "bali", "kerala"].map((s) => destinations.find((d) => d.slug === s)!).filter(Boolean);

  return (
    <>
      {/* Hero: the composer is the product */}
      <section className="relative bg-night text-white overflow-hidden">
        <div aria-hidden className="absolute inset-0 grain opacity-60" />
        <div aria-hidden className="beam absolute -top-24 left-[58%] h-[140%] w-56 bg-gradient-to-b from-marigold/35 via-rani/10 to-transparent blur-2xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-12 sm:pt-16 pb-16 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <div className="rise">
            <h1 className="display-xl text-[3.1rem] sm:text-7xl lg:text-[5.6rem]">
              Every event starts as a sentence.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/80 leading-relaxed">
              Tell eventsisus what you are planning in your own words. See what it will cost, what it takes to get right, and who can deliver it, anywhere in India and beyond.
            </p>
            <div className="mt-8" style={{ animationDelay: "120ms" }}>
              <Composer />
            </div>
          </div>
          <div className="hidden lg:block relative rise" style={{ animationDelay: "220ms" }}>
            <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden ring-1 ring-white/10">
              <Image src="/img/aerial-act.webp" alt="An aerial performer above a lit stage" fill priority sizes="(min-width:1024px) 34vw, 0px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/10 to-transparent" />
              <div className="absolute bottom-0 p-6">
                <p className="font-display text-2xl font-bold leading-tight">From a sangeet in Salt Lake to a gala in Dubai.</p>
                <p className="mt-2 text-sm text-white/75">Planning knowledge built from years of producing events across India and abroad.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-20">
        <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <h2 className="font-display text-4xl sm:text-5xl font-bold">Who are you planning for?</h2>
          <p className="text-muted text-lg max-w-xl">Each kind of event has its own worries. Start from yours.</p>
        </div>
        <ul className="mt-10 divide-y divide-mist border-y border-mist">
          {customers.map((a) => (
            <li key={a.slug}>
              <Link href={`/for/${a.slug}`} className="group grid gap-2 sm:grid-cols-[1fr_1.2fr_auto] items-center py-6 sm:py-7">
                <span className="font-display text-2xl sm:text-3xl font-bold group-hover:text-rani transition-colors">{a.name}</span>
                <span className="text-muted">{a.short}</span>
                <span className="text-sm font-semibold underline decoration-marigold decoration-2 underline-offset-4">See how it works</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 rounded-3xl bg-mist/60 p-6 sm:p-8 grid gap-6 md:grid-cols-[1fr_2fr] md:items-center">
          <div>
            <h3 className="font-display text-2xl font-bold">You make events happen?</h3>
            <p className="text-muted mt-1">Free profiles. Commission only on business that closes here.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {partners.map((a) => (
              <Link key={a.slug} href={`/for/${a.slug}`} className="rounded-2xl bg-card p-4 hover:ring-2 hover:ring-ink/10">
                <span className="font-semibold">{a.name}</span>
                <span className="block text-sm text-muted mt-1">{a.short}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works: a real sequence */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-24">
        <h2 className="font-display text-4xl sm:text-5xl font-bold max-w-2xl">From idea to booked, with you in control at every step.</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-4">
          {[
            ["Describe it", "One sentence, or the full builder. Guests, days, place and the feel you want."],
            ["See the real shape", "A line-by-line cost sheet, a timeline and the caveats that catch people out."],
            ["Choose who hears about it", "Your brief goes only to the venues, vendors or planners you pick. Want suggestions? You approve the list first."],
            ["Compare and book", "Proposals answer the same brief, so you compare like with like. Or hand the whole event to a planner."],
          ].map(([t, b], i) => (
            <li key={t} className="relative pt-8">
              <span className="absolute top-0 left-0 font-display text-sm font-bold text-rani">Step {i + 1}</span>
              <h3 className="font-display text-2xl font-bold cue-line pl-12 -ml-0">{t}</h3>
              <p className="mt-3 text-muted leading-relaxed">{b}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-24">
        <div className="grid gap-5 lg:grid-cols-3">
          <Link href="/plan" className="lg:row-span-2 rounded-3xl bg-ink text-white p-7 flex flex-col justify-between min-h-80 group">
            <div>
              <h3 className="font-display text-3xl font-bold">Build your own cost sheet</h3>
              <p className="mt-3 text-white/75 max-w-sm">Switch lines on and off, change the city or the feel, and watch the budget move. Print it or share the link with your boss.</p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-2 text-center text-sm">
              {["Essential", "Premium", "Luxe"].map((t, i) => (
                <span key={t} className={`rounded-xl py-3 ${i === 1 ? "bg-marigold text-ink font-semibold" : "bg-white/10"}`}>{t}</span>
              ))}
            </div>
          </Link>
          <Link href="/assistant" className="rounded-3xl bg-card border border-mist p-7 hover:border-ink/25">
            <h3 className="font-display text-2xl font-bold">Ask the planning assistant</h3>
            <p className="mt-2 text-muted">Trained on events: costs, acts, places, permissions and timelines.</p>
          </Link>
          <Link href="/guides" className="rounded-3xl bg-card border border-mist p-7 hover:border-ink/25">
            <h3 className="font-display text-2xl font-bold">Guided walkthroughs</h3>
            <p className="mt-2 text-muted">What makes each kind of event succeed, week by week.</p>
          </Link>
          <Link href="/resources" className="rounded-3xl bg-marigold-soft p-7 hover:ring-2 hover:ring-marigold">
            <h3 className="font-display text-2xl font-bold">Planning documents</h3>
            <p className="mt-2 text-ink/75">Sample estimates, run-of-show and comparison templates, free once you register your event.</p>
          </Link>
          <Link href="/support" className="rounded-3xl bg-rani-soft p-7 hover:ring-2 hover:ring-rani/40">
            <h3 className="font-display text-2xl font-bold">Video consultation</h3>
            <p className="mt-2 text-ink/75">Book a call with a producer to talk your event through.</p>
          </Link>
        </div>
      </section>

      {/* Neutrality */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-24">
        <div className="rounded-[2rem] border-2 border-ink p-7 sm:p-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold">Your brief goes where you send it.</h2>
            <p className="mt-4 text-muted text-lg">eventsisus does not sell your details or auction your enquiry. You decide who hears about your event.</p>
          </div>
          <ul className="space-y-6">
            <li>
              <h3 className="font-semibold text-lg">You choose the recipients</h3>
              <p className="text-muted">By default an enquiry goes only to the providers you selected.</p>
            </li>
            <li>
              <h3 className="font-semibold text-lg">Wider matching only if you ask</h3>
              <p className="text-muted">Ask for suggestions and we show you who would receive your brief before anything is shared.</p>
            </li>
            <li>
              <h3 className="font-semibold text-lg">No paid placement</h3>
              <p className="text-muted">Fit for your event decides who appears in search, not who pays. eventsisus is operated by Matrix 360 Pvt Ltd; its events division, Matrix Events, is a founding planning provider and gets no preference. <Link className="underline" href="/about">How we work</Link></p>
            </li>
          </ul>
        </div>
      </section>

      {/* Destinations */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl sm:text-5xl font-bold">Where should it happen?</h2>
          <Link href="/destinations" className="font-semibold underline decoration-marigold decoration-2 underline-offset-4">All destinations</Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <Postcard key={p.slug} place={p} />
          ))}
        </div>
      </section>

      {/* Planning support, labelled */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-24">
        <div className="grid gap-8 lg:grid-cols-2 items-center">
          <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden">
            <Image src="/img/townhall-moment.webp" alt="A producer-run corporate event in a full hall" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="inline-block rounded-full bg-mist px-3 py-1 text-sm text-muted">Planning support from Matrix Events, founding planning provider</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold">Rather hand it to a producer?</h2>
            <p className="mt-4 text-muted text-lg leading-relaxed">
              Talk your event through with an experienced producer, on a call or a video consultation. If you want the whole event managed, the planning fee is 15 to 20% of the managed spend, with a minimum fee. You are free to choose any other planner on eventsisus instead.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/support" className="px-5 py-3 rounded-full bg-ink text-white font-semibold">Talk to a producer</Link>
              <Link href="/pricing" className="px-5 py-3 rounded-full border border-ink/20 font-semibold hover:bg-mist">How pricing works</Link>
            </div>
            <p className="mt-4 text-xs text-muted">Matrix Events is a separately operated division of Matrix 360 Pvt Ltd, which operates eventsisus.</p>
          </div>
        </div>
      </section>

      {/* Emergency */}
      <section id="emergency-band" className="mx-auto max-w-7xl px-4 sm:px-6 pt-24">
        <div className="rounded-[2rem] bg-rani text-white p-7 sm:p-10 grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">Something gone wrong on the day?</h2>
            <p className="mt-3 text-white/85 max-w-xl">A vendor did not turn up, the sound failed or the artiste cancelled. Tell us the city and what you need, and a producer calls you back to help find a replacement.</p>
          </div>
          <div className="md:text-right">
            <Link href="/support#emergency" className="inline-flex px-6 py-4 rounded-full bg-white text-rani font-bold text-lg">Get emergency help</Link>
          </div>
        </div>
      </section>

      {/* Territory partners */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-24">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end border-t border-mist pt-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">Be eventsisus in your city.</h2>
            <p className="mt-3 text-muted text-lg max-w-2xl">We are inviting territory partners across India to bring local venues, vendors and customers onto the platform, and earn on the business they bring.</p>
          </div>
          <Link href="/partners#territory" className="px-5 py-3 rounded-full bg-ink text-white font-semibold justify-self-start">Become a territory partner</Link>
        </div>
      </section>
    </>
  );
}
