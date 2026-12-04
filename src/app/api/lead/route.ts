import { NextResponse } from "next/server";
import { save } from "@/lib/store";
import { clean, validContact } from "../_validate";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  const name = clean(b.name, 120), phone = clean(b.phone, 20), email = clean(b.email, 160);
  const err = validContact(name, phone, email);
  if (err) return NextResponse.json({ error: err }, { status: 400 });
  if (!email) return NextResponse.json({ error: "Add your email so we can send the documents." }, { status: 400 });
  const r = await save("leads", {
    name, phone, email,
    organisation: clean(b.organisation, 160),
    role: clean(b.role, 60),
    event_type: clean(b.eventType, 60),
    event_month: clean(b.month, 40),
    guests: Number(b.guests) || null,
    city: clean(b.city, 80),
    source: clean(b.source, 60) || "resources",
  }, "MB");
  const res = NextResponse.json({ ok: true, ref: r.id, persisted: r.persisted });
  // Unlocks the planning documents on this browser for a year.
  res.cookies.set("evs_member", r.id, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax", httpOnly: true, secure: process.env.NODE_ENV === "production" });
  return res;
}
