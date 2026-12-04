import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 pt-20">
      <h1 className="display-xl text-6xl">This page is not on the run-of-show.</h1>
      <p className="mt-4 text-muted text-lg">The link may be old or mistyped.</p>
      <div className="mt-8 flex gap-3"><Link href="/" className="px-5 py-3 rounded-full bg-ink text-white font-semibold">Go home</Link><Link href="/plan" className="px-5 py-3 rounded-full border border-ink/20 font-semibold">Plan an event</Link></div>
    </div>
  );
}
