"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";

const nav = [
  { href: "/plan", label: "Plan and cost" },
  { href: "/assistant", label: "Assistant" },
  { href: "/destinations", label: "Destinations" },
  { href: "/guides", label: "Guides" },
  { href: "/discover", label: "Talent and partners" },
  { href: "/partners", label: "For partners" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const dark = path === "/";
  return (
    <header className={`${dark ? "bg-night text-white" : "bg-paper/90 backdrop-blur text-ink border-b border-mist"} sticky top-0 z-40`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center gap-6">
        <Link href="/" aria-label="eventsisus home" className="shrink-0">
          <Wordmark light={dark} />
        </Link>
        <nav aria-label="Main" className="hidden lg:flex items-center gap-1 text-[0.95rem]">
          {nav.map((n) => {
            const active = path === n.href || path.startsWith(n.href + "/");
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`px-3 py-2 rounded-lg transition-colors ${active ? (dark ? "bg-white/10" : "bg-mist") : dark ? "hover:bg-white/10" : "hover:bg-mist"}`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link href="/support#emergency" className={`hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${dark ? "text-white/85 hover:bg-white/10" : "text-muted hover:bg-mist"}`}>
            <span className="h-2 w-2 rounded-full bg-rani animate-pulse" aria-hidden />
            Event-day emergency
          </Link>
          <Link href="/enquire" className="hidden sm:inline-flex px-4 py-2 rounded-full bg-marigold text-ink font-semibold text-sm hover:brightness-105">
            Send a brief
          </Link>
          <button
            className={`lg:hidden p-2 rounded-lg ${dark ? "hover:bg-white/10" : "hover:bg-mist"}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className={`lg:hidden border-t ${dark ? "border-white/10 bg-night" : "border-mist bg-paper"} px-4 pb-4`}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="block py-3 text-lg border-b border-current/10">
              {n.label}
            </Link>
          ))}
          <Link href="/support#emergency" className="block py-3 text-lg">Event-day emergency</Link>
          <Link href="/enquire" className="mt-3 inline-flex px-5 py-3 rounded-full bg-marigold text-ink font-semibold">Send a brief</Link>
        </nav>
      )}
    </header>
  );
}
