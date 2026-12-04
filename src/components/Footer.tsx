import Link from "next/link";
import Wordmark from "./Wordmark";
import { audiences } from "@/data/audiences";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Wordmark light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            A neutral planning platform for events in India and beyond. Operated by Matrix 360 Pvt Ltd. Matrix Events is a separately operated division and the founding planning provider; it gets no preference in search or routing.
          </p>
          <p className="mt-4 text-xs text-white/55">All costs shown are indicative planning ranges, not quotes. Recheck with vendors for your dates.</p>
        </div>
        <div>
          <h2 className="font-display text-white text-lg mb-3">Plan</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/plan" className="hover:text-white">Cost sheet builder</Link></li>
            <li><Link href="/assistant" className="hover:text-white">Planning assistant</Link></li>
            <li><Link href="/guides" className="hover:text-white">Event guides</Link></li>
            <li><Link href="/destinations" className="hover:text-white">Destinations</Link></li>
            <li><Link href="/resources" className="hover:text-white">Planning documents</Link></li>
            <li><Link href="/support" className="hover:text-white">Talk to a producer</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-white text-lg mb-3">Who it is for</h2>
          <ul className="space-y-2 text-sm">
            {audiences.map((a) => (
              <li key={a.slug}><Link href={`/for/${a.slug}`} className="hover:text-white">{a.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-white text-lg mb-3">eventsisus</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">How we work</Link></li>
            <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
            <li><Link href="/partners" className="hover:text-white">Partners and territory partners</Link></li>
            <li><Link href="/account" className="hover:text-white">Your planning desk</Link></li>
            <li><Link href="/legal/privacy" className="hover:text-white">Privacy</Link></li>
            <li><Link href="/legal/terms" className="hover:text-white">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 text-xs text-white/50 flex flex-wrap gap-x-6 gap-y-2">
          <span>© {new Date().getFullYear()} Matrix 360 Pvt Ltd</span>
          <span>eventsisus is a working name; the brand may change before launch.</span>
        </div>
      </div>
    </footer>
  );
}
