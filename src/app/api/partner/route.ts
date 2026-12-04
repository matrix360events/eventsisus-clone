import { NextResponse } from "next/server";
import { save } from "@/lib/store";
import { notifyWhatsApp } from "@/lib/notify";
import { clean, validContact } from "../_validate";

const needsValidation = ["Stage, light, sound and LED"];

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  const name = clean(b.name, 120), phone = clean(b.phone, 20), email = clean(b.email, 160);
  const err = validContact(name, phone, email);
  if (err) return NextResponse.json({ error: err }, { status: 400 });
  const business = clean(b.business, 160);
  if (business.length < 2) return NextResponse.json({ error: "Add your business or stage name." }, { status: 400 });
  const category = clean(b.category, 80);
  const kind = clean(b.kind, 30) || "vendor";
  const r = await save("partner_applications", {
    name, phone, email, business, category, kind,
    cities: clean(b.cities, 300),
    website: clean(b.website, 200),
    about: clean(b.about, 2000),
    status: needsValidation.includes(category) ? "pending_validation" : "pending_review",
  }, "PT");
  await notifyWhatsApp(`New eventsisus partner application ${r.id}: ${business} (${kind}, ${category || "category open"}).`);
  return NextResponse.json({ ok: true, ref: r.id, persisted: r.persisted, validation: needsValidation.includes(category) });
}
