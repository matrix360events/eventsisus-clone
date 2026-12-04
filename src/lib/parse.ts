import { eventTypes } from "@/data/eventTypes";
import { places, placeAliases, findPlace } from "@/data/places";
import type { Tier } from "@/data/costModel";
import { defaultBrief, type Brief } from "./estimate";

export type Parsed = {
  brief: Brief;
  found: { type: boolean; guests: boolean; place: boolean; days: boolean; tier: boolean; month?: string };
  chips: { label: string; value: string; guessed: boolean }[];
};

const months = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const wordNums: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, single: 1, couple: 2 };

export function parseEventText(text: string): Parsed {
  const s = " " + text.toLowerCase().replace(/[,]/g, " ") + " ";

  // event type: longest keyword match wins
  let typeSlug: string | undefined;
  let best = 0;
  for (const e of eventTypes) {
    for (const k of e.keywords) {
      if (s.includes(k) && k.length > best) {
        best = k.length;
        typeSlug = e.slug;
      }
    }
  }
  const brief = defaultBrief(typeSlug ?? "conference");

  // guests
  let guests: number | undefined;
  const gm =
    s.match(/(\d[\d,]*)\s*(?:\+\s*)?(?:guests|people|pax|delegates|dealers|attendees|employees|staff|members|students|persons|heads|guest|invitees)/) ||
    s.match(/(?:for|of|with)\s+(?:about|around|nearly|approx\.?|~)?\s*(\d[\d,]*)\b(?!\s*(?:days?|nights?|lakh|l\b|cr|k\b|%))/);
  if (gm) guests = parseInt(gm[1].replace(/,/g, ""), 10);
  const km = s.match(/(\d+(?:\.\d+)?)\s*k\s*(?:guests|people|pax|crowd|footfall|students)/);
  if (km) guests = Math.round(parseFloat(km[1]) * 1000);
  if (guests && guests > 0 && guests < 100000) brief.guests = guests;
  if (brief.type && findTravel(brief.type)) brief.travelling = brief.guests;

  // days
  let days: number | undefined;
  const dm = s.match(/(\d+|one|two|three|four|five|six|seven|single)[\s-]*(?:day|days)\b/);
  if (dm) days = /\d/.test(dm[1]) ? parseInt(dm[1], 10) : wordNums[dm[1]];
  const nm = s.match(/(\d+|one|two|three|four|five|six|seven)[\s-]*(?:night|nights)\b/);
  if (!days && nm) days = (/\d/.test(nm[1]) ? parseInt(nm[1], 10) : wordNums[nm[1]]) + 1;
  if (s.includes("weekend") && !days) days = 2;
  if (days && days > 0 && days <= 10) brief.days = days;

  // place
  let placeSlug: string | undefined;
  for (const p of places) {
    if (s.includes(" " + p.name.toLowerCase())) placeSlug = p.slug;
  }
  if (!placeSlug) {
    for (const [alias, slug] of Object.entries(placeAliases)) {
      if (s.includes(alias)) {
        placeSlug = slug;
        break;
      }
    }
  }
  if (placeSlug && findPlace(placeSlug)) {
    brief.place = placeSlug;
    const pl = findPlace(placeSlug)!;
    if (pl.kind === "destination" || pl.kind === "international" || pl.kind === "getaway") {
      brief.stay = true;
      if (pl.travel !== "local") brief.travelling = brief.guests;
    }
  }
  if (/\b(stay|overnight|resort|residential|rooms)\b/.test(s)) brief.stay = true;

  // tier
  let tier: Tier | undefined;
  if (/(luxury|luxe|five[- ]star|5[- ]star|palace|lavish|grand|premium plus|ultra)/.test(s)) tier = "luxe";
  else if (/(premium|upscale|classy|four[- ]star|4[- ]star|elegant)/.test(s)) tier = "premium";
  else if (/(budget|simple|small budget|low cost|affordable|economical|basic|essential)/.test(s)) tier = "essential";
  if (tier) brief.tier = tier;

  // budget hint: "budget of 20 lakh" can nudge tier
  const bm = s.match(/(\d+(?:\.\d+)?)\s*(lakh|lac|l\b|crore|cr)\b/);
  let budgetText: string | undefined;
  if (bm) budgetText = `${bm[1]} ${/cr/.test(bm[2]) ? "crore" : "lakh"}`;

  const month = months.find((m) => s.includes(m) || s.includes(" " + m.slice(0, 3) + " "));

  const ev = eventTypes.find((e) => e.slug === brief.type)!;
  const pl = findPlace(brief.place)!;
  const chips = [
    { label: "Event", value: ev.name, guessed: !typeSlug },
    { label: "Guests", value: brief.guests.toLocaleString("en-IN"), guessed: !guests },
    { label: "Days", value: String(brief.days), guessed: !days },
    { label: "Where", value: pl.name, guessed: !placeSlug },
    { label: "Feel", value: brief.tier[0].toUpperCase() + brief.tier.slice(1), guessed: !tier },
  ];
  if (month) chips.push({ label: "When", value: month[0].toUpperCase() + month.slice(1), guessed: false });
  if (budgetText) chips.push({ label: "Budget", value: budgetText, guessed: false });

  return {
    brief,
    found: { type: !!typeSlug, guests: !!guests, place: !!placeSlug, days: !!days, tier: !!tier, month },
    chips,
  };
}

function findTravel(slug: string) {
  const e = eventTypes.find((x) => x.slug === slug);
  return e?.items.travel !== undefined;
}
