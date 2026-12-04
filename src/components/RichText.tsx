import Link from "next/link";
import { Fragment } from "react";

// Renders the assistant's light formatting: paragraphs, "- " bullets and **bold**.
function inline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => (p.startsWith("**") && p.endsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : <Fragment key={i}>{p}</Fragment>));
}

export default function RichText({ text }: { text: string }) {
  const blocks = text.trim().split(/\n{2,}/);
  return (
    <div className="space-y-3">
      {blocks.map((b, i) => {
        const lines = b.split("\n");
        const isList = lines.every((l) => /^\s*[-•]\s+/.test(l) || l.trim() === "") || (lines.length > 1 && lines.slice(1).every((l) => /^\s*[-•]\s+/.test(l)));
        if (isList) {
          const head = /^\s*[-•]\s+/.test(lines[0]) ? null : lines[0];
          const items = (head ? lines.slice(1) : lines).filter((l) => l.trim());
          return (
            <div key={i}>
              {head && <p className="mb-1">{inline(head)}</p>}
              <ul className="list-disc pl-5 space-y-1">
                {items.map((l, j) => (
                  <li key={j}>{inline(l.replace(/^\s*[-•]\s+/, ""))}</li>
                ))}
              </ul>
            </div>
          );
        }
        return <p key={i}>{inline(b)}</p>;
      })}
    </div>
  );
}

export function ActionLinks({ actions, dark = false }: { actions: { label: string; href: string }[]; dark?: boolean }) {
  if (!actions.length) return null;
  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {actions.map((a) => (
        <Link
          key={a.href + a.label}
          href={a.href}
          className={`text-sm px-3 py-1.5 rounded-full border ${dark ? "border-white/25 hover:bg-white/10" : "border-ink/20 hover:bg-mist"}`}
        >
          {a.label}
        </Link>
      ))}
    </div>
  );
}
