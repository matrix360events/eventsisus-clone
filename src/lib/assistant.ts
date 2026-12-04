import { parseEventText } from "./parse";
import { estimate, briefToQuery } from "./estimate";
import { rangeShort, inrShort } from "./format";
import { eventTypes } from "@/data/eventTypes";
import { places, placeAliases, findPlace } from "@/data/places";
import { talent } from "@/data/talent";

export type Action = { label: string; href: string };
export type AssistantAnswer = { reply: string; actions: Action[]; grounding: string };

const has = (s: string, words: string[]) => words.some((w) => s.includes(w));

function findMentionedPlace(s: string) {
  for (const p of places) if (s.includes(p.name.toLowerCase())) return p;
  for (const [alias, slug] of Object.entries(placeAliases)) if (s.includes(alias)) return findPlace(slug);
  return undefined;
}

function findMentionedType(s: string) {
  let best: (typeof eventTypes)[number] | undefined;
  let len = 0;
  for (const e of eventTypes) for (const k of e.keywords) if (s.includes(k) && k.length > len) { best = e; len = k.length; }
  return best;
}

// A rules-based events assistant used when no language model key is configured,
// and as grounding data when one is.
export function localAnswer(text: string): AssistantAnswer {
  const s = " " + text.toLowerCase() + " ";

  if (has(s, ["emergency", "urgent", "didn't show", "did not show", "no show", "cancelled on us", "last minute", "last-minute", "help now", "asap", "tonight"])) {
    return {
      reply:
        "If something has gone wrong on an event today, use the emergency desk. Tell us the city, the venue and what you need (a replacement vendor, equipment, an artiste, transport) and a producer will call you back.\n\nWhile you wait: keep the venue manager informed, write down what was contracted and what failed, and keep payments on hold for the vendor that let you down.",
      actions: [{ label: "Open the emergency desk", href: "/support#emergency" }],
      grounding: "Emergency desk at /support#emergency, callback based.",
    };
  }

  if (has(s, ["matrix events", "who owns", "who runs", "owned by", "neutral", "bias", "paid placement"])) {
    return {
      reply:
        "eventsisus is operated by Matrix 360 Pvt Ltd. Matrix Events is a separately operated division of the same group and is the founding planning provider on the platform, shown in a labelled planning-support section.\n\nSearch, matching and routing carry no preference for Matrix Events or anyone else, and there is no paid placement. Your brief goes only to the providers you choose.",
      actions: [{ label: "Read how eventsisus works", href: "/about" }],
      grounding: "Ownership disclosure.",
    };
  }

  if (has(s, ["commission", "how do you make money", "how does eventsisus earn", "your fee", "planning fee", "what does it cost to use", "charges", "pricing"])) {
    return {
      reply:
        "Planning tools, the assistant and cost sheets are free for customers.\n\nIf you ask eventsisus to manage the whole event, the planning fee is 15 to 20% of the managed spend, with a minimum fee. Partners (venues, vendors, artistes, planners) pay a commission only on business that closes through the platform. Exact partner rates are set in each partner agreement.",
      actions: [{ label: "See pricing", href: "/pricing" }],
      grounding: "Planning fee 15 to 20% of managed spend with a minimum; free tools.",
    };
  }

  if (has(s, ["list my", "list our", "partner with", "join as", "vendor registration", "claim", "territory", "affiliate", "franchise"])) {
    return {
      reply:
        "Venues, vendors, artistes, speakers and planners can claim a free profile. Artistes, performers and AV crews can list straight away; light, sound and LED partners are validated before going live. Commission applies only on business that closes through eventsisus.\n\nWe are also inviting territory partners to represent eventsisus in their city or state.",
      actions: [
        { label: "Claim a profile", href: "/partners/join" },
        { label: "Territory partners", href: "/partners#territory" },
      ],
      grounding: "Partner onboarding.",
    };
  }

  const t = talent.find((x) => s.includes(x.name.toLowerCase().split(" ")[0]) && has(s, ["fee", "cost", "charge", "price", "how much", "budget"]));
  if (has(s, ["singer", "band", "dj", "comedian", "stand-up", "standup", "speaker", "anchor", "emcee", "artiste", "artist", "performer", "magician", "celebrity", "troupe"])) {
    const pick = t ? [t] : talent.filter((x) => {
      if (has(s, ["speaker", "motivational", "keynote"])) return x.group === "Speakers";
      if (has(s, ["comedian", "stand-up", "standup", "anchor", "emcee", "host"])) return x.group === "Comedy and hosting";
      if (has(s, ["dance", "magician", "aerial", "troupe", "performer"])) return x.group === "Performance";
      return x.group === "Music";
    });
    const lines = pick.slice(0, 6).map((x) => `- **${x.name}:** ${rangeShort(x.band[0], x.band[1])} per show. ${x.note}`);
    return {
      reply:
        `Indicative fee bands, before travel, stay, rider and GST:\n\n${lines.join("\n")}\n\nFees move with the date, the city and how well known the act is. Treat these as a starting point and recheck with the artiste's manager.`,
      actions: [{ label: "See all fee bands", href: "/discover#artistes" }],
      grounding: lines.join("\n"),
    };
  }

  const place = findMentionedPlace(s);
  const type = findMentionedType(s);
  const parsed = parseEventText(text);
  const wantsCost = has(s, ["cost", "budget", "how much", "estimate", "price", "spend", "quote", "lakh", "crore"]) || (parsed.found.guests && (parsed.found.type || parsed.found.place));

  if (wantsCost) {
    const e = estimate(parsed.brief);
    const top = e.lines.filter((l) => l.included).sort((a, b) => b.hi - a.hi).slice(0, 4);
    const guessed = parsed.chips.filter((c) => c.guessed).map((c) => c.label.toLowerCase());
    return {
      reply:
        `For a ${e.event.name.toLowerCase()} for ${e.brief.guests.toLocaleString("en-IN")} guests over ${e.brief.days} day${e.brief.days > 1 ? "s" : ""} in ${e.place.name} at a ${e.brief.tier} level, plan for **${rangeShort(e.total[0], e.total[1])}** before GST, or about ${rangeShort(e.perGuest[0], e.perGuest[1])} per guest.\n\nThe biggest lines:\n${top.map((l) => `- **${l.label}:** ${rangeShort(l.lo, l.hi)}`).join("\n")}\n\n${guessed.length ? `I assumed the ${guessed.join(", ")}; change them in the planner. ` : ""}These are indicative ranges from typical market rates. Recheck every line with vendors for your dates.`,
      actions: [
        { label: "Open this cost sheet", href: `/plan?${briefToQuery(e.brief)}` },
        { label: "Send the brief to providers", href: `/enquire?${briefToQuery(e.brief)}` },
      ],
      grounding: `Estimate ${rangeShort(e.total[0], e.total[1])}; lines: ${e.lines.map((l) => `${l.label} ${inrShort(l.lo)}-${inrShort(l.hi)}`).join("; ")}`,
    };
  }

  if (place && place.summary) {
    return {
      reply:
        `**${place.name}:** ${place.summary}\n\n- **Best months:** ${place.bestMonths ?? "Check locally"}\n${place.avoid ? `- **Avoid:** ${place.avoid}\n` : ""}${place.goodFor?.length ? `- **Good for:** ${place.goodFor.join(", ")}\n` : ""}${place.caveats?.length ? `\nWorth knowing: ${place.caveats[0]}` : ""}`,
      actions: [
        { label: `Read the ${place.name} guide`, href: `/destinations/${place.slug}` },
        { label: `Cost an event in ${place.name}`, href: `/plan?p=${place.slug}${type ? `&t=${type.slug}` : ""}` },
      ],
      grounding: place.summary,
    };
  }

  if (type) {
    return {
      reply:
        `What makes a ${type.name.toLowerCase()} work:\n\n${type.successFactors.slice(0, 4).map((f) => `- **${f.title}:** ${f.body}`).join("\n")}\n\nThe full guide has a week-by-week timeline and the caveats people learn too late.`,
      actions: [
        { label: "Read the full guide", href: `/guides/${type.slug}` },
        { label: "Cost it", href: `/plan?t=${type.slug}` },
      ],
      grounding: type.successFactors.map((f) => f.title).join(", "),
    };
  }

  return {
    reply:
      "I can price an event, compare destinations, suggest acts and speakers for a budget, or walk you through what makes a particular event work.\n\nTry describing it in one line, for example: \"Offsite for 60 people in Goa in March, premium\", or ask \"What does a Sufi band cost for a wedding?\"",
    actions: [
      { label: "Plan an event", href: "/plan" },
      { label: "Browse destinations", href: "/destinations" },
    ],
    grounding: "",
  };
}

export const SYSTEM_PROMPT = `You are the eventsisus planning assistant, an expert Indian event planner who helps customers plan corporate events, weddings, parties, college fests and sponsored events in India and abroad.
Rules:
- Be warm, concise and practical. Use short paragraphs and "- " bullets. Use **bold** sparingly for labels.
- All costs are indicative ranges in INR (use lakh and crore) and must be rechecked with vendors. Never present a figure as a quote.
- When platform data is provided, use those figures rather than your own.
- Never name or recommend specific third-party vendors, venues or artistes as if eventsisus has verified them. Speak in categories.
- eventsisus is operated by Matrix 360 Pvt Ltd. Matrix Events is a separately operated division and the founding planning provider; it gets no preference in search or routing. Mention this only if asked about ownership or neutrality.
- Enquiries go only to providers the customer chooses. Wider matching happens only if the customer asks for it and approves the recipients first.
- For anything happening today that has gone wrong, point to the emergency desk at /support#emergency.
- Do not give legal, tax or medical advice beyond general pointers; suggest checking with a professional.`;
