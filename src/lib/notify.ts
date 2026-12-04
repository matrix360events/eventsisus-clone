// WhatsApp alerts through the WhatsApp Cloud API when configured.
// Without credentials the alert is logged, so nothing breaks in preview.
export async function notifyWhatsApp(text: string): Promise<{ sent: boolean }> {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const to = process.env.WHATSAPP_NOTIFY_TO; // comma-separated numbers in international format
  if (!token || !phoneId || !to) {
    console.log("[eventsisus] WhatsApp alert (not sent, not configured):", text);
    return { sent: false };
  }
  let sent = false;
  for (const number of to.split(",").map((s) => s.trim()).filter(Boolean)) {
    try {
      const res = await fetch(`https://graph.facebook.com/v20.0/${phoneId}/messages`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ messaging_product: "whatsapp", to: number, type: "text", text: { body: text.slice(0, 4000) } }),
      });
      if (res.ok) sent = true;
      else console.error("[eventsisus] WhatsApp send failed", res.status, await res.text());
    } catch (e) {
      console.error("[eventsisus] WhatsApp error", e);
    }
  }
  return { sent };
}
