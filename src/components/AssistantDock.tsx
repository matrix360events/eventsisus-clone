"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AssistantChat from "./AssistantChat";

export default function AssistantDock() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  if (path === "/assistant") return null;
  return (
    <div className="no-print">
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Ask the planner" className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex items-center gap-2 rounded-full bg-ink text-white p-2.5 sm:pl-3 sm:pr-5 sm:py-3 shadow-[0_10px_30px_-10px_rgba(23,18,59,0.6)] hover:bg-night-2"
        >
          <span className="grid place-items-center h-8 w-8 rounded-full bg-gradient-to-br from-marigold to-rani" aria-hidden>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#17123b" strokeWidth="2.4"><path d="M4 5h16v11H8l-4 4z" /></svg>
          </span>
          <span className="hidden sm:inline">Ask the planner</span>
        </button>
      )}
      {open && (
        <div role="dialog" aria-modal="false" aria-label="Planning assistant" className="fixed z-50 inset-x-0 bottom-0 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-[26rem] h-[80dvh] sm:h-[36rem] bg-paper border border-mist sm:rounded-3xl rounded-t-3xl shadow-2xl flex flex-col">
          <div className="flex items-center justify-between px-5 py-4 border-b border-mist">
            <div>
              <p className="font-display text-lg font-bold">Planning assistant</p>
              <p className="text-xs text-muted">Indicative answers. Recheck costs with vendors.</p>
            </div>
            <button onClick={() => setOpen(false)} className="p-2 rounded-lg hover:bg-mist" aria-label="Close assistant">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <div className="flex-1 min-h-0 p-4">
            <AssistantChat compact />
          </div>
        </div>
      )}
    </div>
  );
}
