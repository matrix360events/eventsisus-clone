// Persistence. Writes to Supabase over its REST API when configured,
// otherwise logs to the server console so the flows still work in preview.
export type StoreResult = { ok: boolean; id: string; persisted: boolean };

function ref(prefix: string) {
  const n = Date.now().toString(36).toUpperCase().slice(-5);
  const r = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `${prefix}-${n}${r}`;
}

export async function save(table: "enquiries" | "leads" | "partner_applications" | "callbacks", row: Record<string, unknown>, prefix: string): Promise<StoreResult> {
  const id = ref(prefix);
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.log(`[eventsisus] ${table} (not persisted, Supabase not configured)`, JSON.stringify({ id, ...row }));
    return { ok: true, id, persisted: false };
  }
  try {
    const res = await fetch(`${url}/rest/v1/${table}`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ ref: id, ...row }),
    });
    if (!res.ok) {
      console.error(`[eventsisus] Supabase insert into ${table} failed`, res.status, await res.text());
      return { ok: true, id, persisted: false };
    }
    return { ok: true, id, persisted: true };
  } catch (e) {
    console.error("[eventsisus] Supabase error", e);
    return { ok: true, id, persisted: false };
  }
}
