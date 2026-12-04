import { NextResponse } from "next/server";
import { save } from "@/lib/store";
import { notifyWhatsApp } from "@/lib/notify";
import { clean, validContact } from "../_validate";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "Send the enquiry as JSON." }, { status: 400 });
  const name = clean(b.name, 120), phone = clean(b.phone, 20), email = clean(b.email, 160);
  const err = validContact(name, phone, email);
  if (err) return NextResponse.json({ error: err }, { status: 400 });
  if (b.consent !== true) return NextResponse.json({ error: "Tick the box to agree to share your brief." }, { status: 400 });
  const routing = b.routing === "match" ? "match" : "chosen";
  const providers: string[] = Array.isArray(b.providers) ? b.providers.map((p: unknown) => clean(p, 80)).filter(Boolean).slice(0, 20) : [];
  if (routing === "chosen" && providers.length === 0) return NextResponse.json({ error: "Pick at least one provider, or ask us to suggest matches." }, { status: 400 });
  const row = {
    name, phone, email,
    city: clean(b.city, 80),
    event_type: clean(b.eventType, 60),
    guests: Number(b.guests) || null,
    days: Number(b.days) || null,
    place: clean(b.place, 60),
    tier: clean(b.tier, 20),
    event_date: clean(b.date, 40),
    budget_low: Number(b.budgetLow) || null,
    budget_high: Number(b.budgetHigh) || null,
    notes: clean(b.notes, 2000),
    topic: clean(b.topic, 40),
    routing,
    providers,
    status: routing === "match" ? "awaiting_recipient_approval" : "new",
  };
  const r = await save("enquiries", row, "EV");
  await notifyWhatsApp(`New eventsisus brief ${r.id}: ${row.event_type || "event"}, ${row.guests ?? "?"} guests, ${row.place || "place open"}. Routing: ${routing === "match" ? "customer asked for suggestions (approve recipients first)" : providers.join(", ")}.`);
  return NextResponse.json({ ok: true, ref: r.id, persisted: r.persisted });
}
