import { itemMeta, productionShare, planningFeeShare, travelPerHead, unit, type ItemKey, type Tier } from "@/data/costModel";
import { findEventType, type EventType } from "@/data/eventTypes";
import { findPlace, type Place } from "@/data/places";

export type Brief = {
  type: string; // event type slug
  guests: number;
  days: number;
  tier: Tier;
  place: string; // place slug
  stay: boolean;
  travelling: number; // number of guests who travel in
  planning: boolean; // include full-planning fee
  items?: Partial<Record<ItemKey, boolean>>; // overrides: include/exclude
};

export type Line = {
  key: ItemKey;
  label: string;
  hint: string;
  lo: number;
  hi: number;
  basis: string;
  included: boolean;
};

export type Estimate = {
  brief: Brief;
  event: EventType;
  place: Place;
  lines: Line[];
  subtotal: [number, number];
  planningFee: [number, number] | null;
  total: [number, number];
  perGuest: [number, number];
  roomNights: number;
};

const damp = (f: number) => 1 + (f - 1) * 0.6;

export function defaultBrief(typeSlug = "dealer-meet"): Brief {
  const e = findEventType(typeSlug) ?? findEventType("dealer-meet")!;
  const place = findPlace(e.defaults.place)!;
  return {
    type: e.slug,
    guests: e.defaults.guests,
    days: e.defaults.days,
    tier: e.defaults.tier,
    place: place.slug,
    stay: e.defaults.stay,
    travelling: e.items.travel !== undefined ? e.defaults.guests : 0,
    planning: false,
  };
}

export function estimate(b: Brief): Estimate {
  const event = findEventType(b.type) ?? findEventType("conference")!;
  const place = findPlace(b.place) ?? findPlace("kolkata")!;
  const g = Math.max(1, Math.round(b.guests));
  const d = Math.max(1, Math.round(b.days));
  const t = b.tier;
  const nights = Math.max(1, d - 1); // arrive day one, leave on the last day
  const rooms = Math.ceil(g / event.occupancy);
  const roomNights = b.stay ? rooms * nights : 0;
  const lines: Line[] = [];

  const add = (key: ItemKey, lo: number, hi: number, basis: string, defaultOn: boolean) => {
    const override = b.items?.[key];
    const included = override === undefined ? defaultOn : override;
    lines.push({ key, label: itemMeta[key].label, hint: itemMeta[key].hint, lo, hi, basis, included });
  };

  const m = (k: ItemKey) => event.items[k] ?? 0;
  const on = (k: ItemKey) => event.items[k] !== undefined && (event.items[k] ?? 0) > 0;

  // venue + F&B
  {
    const u = unit.venue_fb[t].perHead!;
    const mult = m("venue_fb") || 1;
    const f = place.factor;
    add("venue_fb", u[0] * g * d * mult * f, u[1] * g * d * mult * f, `${g} guests × ${d} day${d > 1 ? "s" : ""}`, on("venue_fb"));
  }
  // stay
  {
    const u = unit.stay[t].base!;
    const f = place.stayFactor;
    const rn = rooms * nights;
    add("stay", u[0] * rn * f, u[1] * rn * f, `${rooms} rooms × ${nights} night${nights > 1 ? "s" : ""}`, b.stay);
  }
  // stage
  for (const k of ["stage_av", "decor", "branding"] as const) {
    const u = unit[k][t];
    const mult = m(k) || 0.5;
    const f = k === "decor" ? place.factor : damp(place.factor);
    const dayMult = k === "branding" ? 1 : 1 + (d - 1) * 0.55;
    const lo = ((u.base?.[0] ?? 0) * dayMult + (u.perHead?.[0] ?? 0) * g) * mult * f;
    const hi = ((u.base?.[1] ?? 0) * dayMult + (u.perHead?.[1] ?? 0) * g) * mult * f;
    add(k, lo, hi, k === "branding" ? "Set plus per-guest print" : `Set build${d > 1 ? `, ${d} show days` : ""}`, on(k));
  }
  // entertainment
  {
    const u = unit.entertainment[t].base!;
    const mult = m("entertainment") || 0.5;
    add("entertainment", u[0] * mult, u[1] * mult, "Fee band for the act or speaker", on("entertainment"));
  }
  // photo/video
  {
    const u = unit.photo_video[t].base!;
    const mult = m("photo_video") || 0.5;
    const f = damp(place.factor);
    add("photo_video", u[0] * d * mult * f, u[1] * d * mult * f, `${d} day${d > 1 ? "s" : ""} of coverage`, on("photo_video"));
  }
  // travel
  {
    const traveller = Math.max(0, Math.min(g, Math.round(b.travelling)));
    const kind = place.travel === "international" ? "international" : "domestic";
    const u = travelPerHead[kind][t];
    const willFly = place.travel !== "local" || traveller > 0;
    const n = traveller || (place.travel !== "local" ? g : 0);
    add("travel", u[0] * n, u[1] * n, n ? `${n} return ${kind} tickets` : "No one travelling in", willFly && n > 0);
  }
  // ground
  {
    const u = unit.ground[t].perHead!;
    const mult = m("ground") || 0.4;
    add("ground", u[0] * g * d * mult * damp(place.factor), u[1] * g * d * mult * damp(place.factor), `${g} guests × ${d} day${d > 1 ? "s" : ""}`, on("ground") || place.travel !== "local");
  }
  // gifting
  {
    const u = unit.gifting[t].perHead!;
    const mult = m("gifting") || 0.5;
    add("gifting", u[0] * g * mult, u[1] * g * mult, `${g} kits or favours`, on("gifting"));
  }

  const included = lines.filter((l) => l.included);
  const base: [number, number] = [included.reduce((s, l) => s + l.lo, 0), included.reduce((s, l) => s + l.hi, 0)];
  const prodOverride = b.items?.production;
  const prodOn = prodOverride === undefined ? true : prodOverride;
  lines.push({
    key: "production",
    label: itemMeta.production.label,
    hint: itemMeta.production.hint,
    lo: base[0] * productionShare[0],
    hi: base[1] * productionShare[1],
    basis: "6 to 9% of the above",
    included: prodOn,
  });
  const subtotal: [number, number] = [
    base[0] + (prodOn ? base[0] * productionShare[0] : 0),
    base[1] + (prodOn ? base[1] * productionShare[1] : 0),
  ];
  const planningFee: [number, number] | null = b.planning
    ? [subtotal[0] * planningFeeShare[0], subtotal[1] * planningFeeShare[1]]
    : null;
  const total: [number, number] = [subtotal[0] + (planningFee?.[0] ?? 0), subtotal[1] + (planningFee?.[1] ?? 0)];
  return {
    brief: { ...b, guests: g, days: d },
    event,
    place,
    lines,
    subtotal,
    planningFee,
    total,
    perGuest: [total[0] / g, total[1] / g],
    roomNights,
  };
}

// Encode a brief into a short URL query so cost sheets can be shared.
export function briefToQuery(b: Brief): string {
  const p = new URLSearchParams({
    t: b.type,
    g: String(b.guests),
    d: String(b.days),
    q: b.tier,
    p: b.place,
    s: b.stay ? "1" : "0",
    tr: String(b.travelling),
    pl: b.planning ? "1" : "0",
  });
  if (b.items) {
    const off = Object.entries(b.items).filter(([, v]) => v === false).map(([k]) => k);
    const onx = Object.entries(b.items).filter(([, v]) => v === true).map(([k]) => k);
    if (off.length) p.set("x", off.join(","));
    if (onx.length) p.set("i", onx.join(","));
  }
  return p.toString();
}

export function briefFromQuery(q: Record<string, string | string[] | undefined>): Brief {
  const get = (k: string) => (Array.isArray(q[k]) ? (q[k] as string[])[0] : (q[k] as string | undefined));
  const base = defaultBrief(get("t") ?? "dealer-meet");
  const tier = get("q");
  const items: Partial<Record<ItemKey, boolean>> = {};
  (get("x") ?? "").split(",").filter(Boolean).forEach((k) => (items[k as ItemKey] = false));
  (get("i") ?? "").split(",").filter(Boolean).forEach((k) => (items[k as ItemKey] = true));
  const num = (k: string, fallback: number, max: number) => {
    const v = Number(get(k));
    return Number.isFinite(v) && v > 0 ? Math.min(max, Math.round(v)) : fallback;
  };
  const placeSlug = get("p");
  return {
    ...base,
    guests: num("g", base.guests, 50000),
    days: num("d", base.days, 10),
    tier: tier === "essential" || tier === "premium" || tier === "luxe" ? tier : base.tier,
    place: placeSlug && findPlace(placeSlug) ? placeSlug : base.place,
    stay: get("s") ? get("s") === "1" : base.stay,
    travelling: get("tr") !== undefined ? Math.max(0, Number(get("tr")) || 0) : base.travelling,
    planning: get("pl") === "1",
    items: Object.keys(items).length ? items : undefined,
  };
}
