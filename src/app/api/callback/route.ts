import { NextResponse } from "next/server";
import { save } from "@/lib/store";
import { notifyWhatsApp } from "@/lib/notify";
import { clean, validContact } from "../_validate";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  const name = clean(b.name, 120), phone = clean(b.phone, 20), email = clean(b.email, 160);
  const err = validContact(name, phone, email);
  if (err) return NextResponse.json({ error: err }, { status: 400 });
  const kind = ["producer", "video", "emergency"].includes(b.kind) ? b.kind : "producer";
  const r = await save("callbacks", {
    kind, name, phone, email,
    city: clean(b.city, 80),
    when_text: clean(b.when, 80),
    message: clean(b.message, 2000),
  }, kind === "emergency" ? "SOS" : "CB");
  await notifyWhatsApp(`${kind === "emergency" ? "EMERGENCY" : kind === "video" ? "Video consult" : "Producer call"} request ${r.id} from ${name}, ${phone}${b.city ? `, ${clean(b.city, 80)}` : ""}: ${clean(b.message, 300)}`);
  return NextResponse.json({ ok: true, ref: r.id, persisted: r.persisted });
}
