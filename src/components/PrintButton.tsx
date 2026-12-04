"use client";
export default function PrintButton() {
  return <button onClick={() => window.print()} className="px-4 py-2.5 rounded-full border border-ink/20 font-semibold text-sm hover:bg-mist">Print or save PDF</button>;
}
