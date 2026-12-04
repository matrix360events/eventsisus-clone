import { NextResponse } from "next/server";
import { localAnswer, SYSTEM_PROMPT } from "@/lib/assistant";

export const runtime = "nodejs";

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  let messages: Msg[] = [];
  try {
    const body = await req.json();
    messages = (Array.isArray(body?.messages) ? body.messages : [])
      .filter((m: Msg) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-12)
      .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, 2000) }));
  } catch {
    return NextResponse.json({ error: "Send a JSON body with a messages array." }, { status: 400 });
  }
  const last = [...messages].reverse().find((m) => m.role === "user");
  if (!last) return NextResponse.json({ error: "Ask a question first." }, { status: 400 });

  const local = localAnswer(last.content);
  const key = process.env.OPENAI_API_KEY;
  if (!key) return NextResponse.json({ reply: local.reply, actions: local.actions, engine: "local" });

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.4,
        max_tokens: 700,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...(local.grounding ? [{ role: "system", content: `Platform data for the latest question (prefer these figures): ${local.grounding}` }] : []),
          ...messages,
        ],
      }),
    });
    if (!res.ok) throw new Error(`OpenAI ${res.status}`);
    const data = await res.json();
    const reply: string | undefined = data?.choices?.[0]?.message?.content;
    if (!reply) throw new Error("empty");
    return NextResponse.json({ reply, actions: local.actions, engine: "openai" });
  } catch (e) {
    console.error("[eventsisus] assistant fell back to local engine", e);
    return NextResponse.json({ reply: local.reply, actions: local.actions, engine: "local" });
  }
}
