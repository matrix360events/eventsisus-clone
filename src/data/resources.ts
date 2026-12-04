// Planning documents unlocked after a member registers a brief.
// All content is eventsisus's own template material; figures are illustrative
// planning ranges, not quotes, and carry the recheck caveat.

export type Block =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] };

export type Resource = {
  slug: string;
  title: string;
  summary: string;
  forWho: string;
  pages: string;
  blocks: Block[];
};

export const resources: Resource[] = [
  {
    slug: "dealer-meet-sample-estimate",
    title: "Sample estimate: two-day dealer meet, 300 guests",
    summary: "A worked cost sheet with every line explained, for a residential dealer meet in an Indian metro.",
    forWho: "Corporate sales and marketing teams",
    pages: "Cost sheet with notes",
    blocks: [
      { kind: "p", text: "This is an illustrative planning estimate for a two-day, one-night dealer meet for 300 guests at an upscale hotel in a Tier-1 Indian city. Use it to see how a real budget is built and where the money goes. All figures exclude GST and must be rechecked with vendors for your dates." },
      { kind: "h", text: "Assumptions" },
      { kind: "list", items: ["300 dealers and spouses, 150 rooms on twin sharing for one night", "Day one: business session and awards; evening gala with one known act", "Day two: breakfast and departures", "Half the guests fly in; the rest come by road or rail"] },
      { kind: "h", text: "Cost sheet" },
      { kind: "table", head: ["Line", "Basis", "Indicative range"], rows: [
        ["Venue, food and beverage", "300 guests, 2 days, hotel F&B package", "₹13 L to ₹23 L"],
        ["Rooms", "150 rooms, 1 night", "₹11 L to ₹21 L"],
        ["Stage, light, sound and LED", "Ballroom stage, LED wall, line array, 2 show days", "₹5 L to ₹10 L"],
        ["Decor and florals", "Entrance, stage backdrop, gala tables", "₹2.5 L to ₹6 L"],
        ["Artistes and anchor", "One cover band or known singer plus anchor", "₹2 L to ₹6 L"],
        ["Photo and video", "Two photographers, one video crew, same-day edit", "₹1.2 L to ₹2.8 L"],
        ["Flights", "150 return domestic tickets", "₹12 L to ₹22 L"],
        ["Local transport", "Airport transfers and coaches", "₹2.7 L to ₹5.4 L"],
        ["Gifts and kits", "Welcome kits and awards", "₹3.2 L to ₹9 L"],
        ["Branding and print", "Backdrops, standees, badges, invites", "₹0.8 L to ₹2 L"],
        ["Production and contingency", "Crew, permissions, insurance, buffer", "6 to 9% of the above"],
      ] },
      { kind: "h", text: "Where to save without anyone noticing" },
      { kind: "list", items: ["Negotiate the F&B package and rooms together; hotels give more on a combined block.", "One strong act beats two average ones. Spend on the anchor before the second act.", "Ship branding once: design backdrops that work for both days.", "Book flights the week winners are confirmed; group fares climb fast."] },
      { kind: "h", text: "Lines people forget" },
      { kind: "list", items: ["Artiste travel, stay and rider", "Early check-in and late check-out", "Driver and crew meals", "Music licences for recorded music at the gala", "GST at 18% on most services"] },
    ],
  },
  {
    slug: "run-of-show-template",
    title: "Run-of-show template for a gala or awards night",
    summary: "The minute-by-minute cue sheet show callers use, with a filled example you can copy.",
    forWho: "Anyone running a stage programme",
    pages: "Cue sheet plus rehearsal checklist",
    blocks: [
      { kind: "p", text: "A run-of-show is the single document everyone on the night works from: anchor, AV, lights, stage manager and the client. Fill it a week before, rehearse from it the day before, and print it large." },
      { kind: "h", text: "Example cue sheet" },
      { kind: "table", head: ["Time", "Segment", "On stage", "Audio", "Lights and LED", "Owner"], rows: [
        ["19:00", "Doors and cocktails", "None", "Lounge playlist", "Warm wash; logo loop on LED", "Venue lead"],
        ["19:45", "Five-minute call", "None", "Voice of God announcement", "Dim house to 60%", "Show caller"],
        ["19:50", "Opener", "Dance troupe", "Track 1", "Chase and strobes; opener video", "AV lead"],
        ["19:56", "Welcome", "Anchor", "Anchor mic 1", "Spot on anchor; title slide", "Anchor"],
        ["20:05", "MD's address", "MD", "Lectern mic", "Lectern special; speaker slides", "Client lead"],
        ["20:20", "Awards: category one", "Anchor and winners", "Walk-up stings", "Winner name slides; follow spot", "Show caller"],
        ["21:10", "Headline act", "Band", "Band line check done at 17:00", "Act's own cues", "Artiste manager"],
        ["22:10", "Dinner", "None", "Dinner playlist", "Warm wash", "Venue lead"],
      ] },
      { kind: "h", text: "Rehearsal checklist" },
      { kind: "list", items: ["Every slide and video tested on the actual LED", "Walk-up and walk-off paths taped on stage", "Award list sealed, with phonetic spellings for the anchor", "Backup laptop running the same file", "Radio channels agreed for AV, stage and client"] },
    ],
  },
  {
    slug: "destination-comparison",
    title: "Destination comparison sheet for offsites and incentives",
    summary: "Compare up to five destinations on access, season, cost and fit, with a scoring method.",
    forWho: "HR, admin and sales teams choosing where to go",
    pages: "Scoring sheet with worked example",
    blocks: [
      { kind: "p", text: "Choosing a destination by gut feel usually means choosing the last place someone enjoyed. Score each option on the six factors below, weight them for your group, and the right answer is usually obvious." },
      { kind: "h", text: "The six factors" },
      { kind: "list", items: ["Access: flight time and direct connections from where your people are", "Season: weather in your month and any peak-season pricing", "Cost: rooms, F&B and flights per head", "Fit: does the place suit the purpose (work, reward, bonding)?", "Paperwork: visas, passports and approvals", "Food and comfort: familiar food, medical access, walking distances"] },
      { kind: "h", text: "Worked example: 80 people from Kolkata, four days in February" },
      { kind: "table", head: ["Factor (weight)", "Goa", "Udaipur", "Dubai", "Bali", "Thailand"], rows: [
        ["Access (25%)", "4", "3", "4", "3", "5"],
        ["Season (15%)", "5", "5", "5", "3", "5"],
        ["Cost (25%)", "4", "3", "2", "3", "4"],
        ["Fit for a reward trip (15%)", "3", "4", "5", "5", "4"],
        ["Paperwork (10%)", "5", "5", "3", "3", "4"],
        ["Food and comfort (10%)", "5", "5", "4", "3", "4"],
        ["Weighted score", "4.2", "3.9", "3.8", "3.4", "4.4"],
      ] },
      { kind: "p", text: "Scores are illustrative for this group and month. Check current visa rules, fares and hotel availability before you commit." },
    ],
  },
  {
    slug: "wedding-planning-workbook",
    title: "Wedding planning workbook for families",
    summary: "Who pays for what, guest list rounds, a function-by-function budget and the twelve-month timeline.",
    forWho: "Parents and couples planning an Indian wedding",
    pages: "Budget split, guest rounds, timeline",
    blocks: [
      { kind: "p", text: "Most wedding stress comes from three things: an unagreed budget, a guest list that keeps growing, and bookings made in the wrong order. This workbook handles all three." },
      { kind: "h", text: "Typical budget split" },
      { kind: "table", head: ["Head", "Share of total", "Notes"], rows: [
        ["Venue and catering", "40 to 50%", "Plate count drives this; fix guest rounds early"],
        ["Decor and florals", "12 to 20%", "Out-of-season flowers cost more"],
        ["Photo and video", "6 to 10%", "Book the team you trust, early"],
        ["Rooms for outstation guests", "8 to 15%", "Block rooms with a release date"],
        ["Entertainment and sangeet", "5 to 10%", "Choreographer two months out"],
        ["Outfits, jewellery and gifts", "Outside this budget", "Usually planned separately by the family"],
        ["Contingency", "5 to 8%", "You will use it"],
      ] },
      { kind: "h", text: "Guest list in rounds" },
      { kind: "list", items: ["Round one: immediate family and closest friends", "Round two: extended family and family friends", "Round three: colleagues, neighbours and courtesy invites", "Agree the number per round and per side before invitations are printed"] },
      { kind: "h", text: "Timeline" },
      { kind: "list", items: ["12 to 6 months: dates with the muhurat, venue, caterer", "6 to 4 months: photographer, decor, makeup, room blocks", "3 to 2 months: invitations, menu tasting, choreographer", "1 month: final counts, day-wise schedules to vendors", "1 week: payments ready, emergency kit packed, one coordinator named"] },
    ],
  },
  {
    slug: "vendor-briefing-checklist",
    title: "Vendor briefing checklist",
    summary: "What to tell each supplier so quotes come back comparable and nothing is missed on the day.",
    forWho: "Anyone collecting quotes",
    pages: "One page per vendor category",
    blocks: [
      { kind: "p", text: "A vague brief gets a vague quote. Send every vendor the same facts and ask the same questions, and you can compare quotes properly." },
      { kind: "h", text: "Send every vendor" },
      { kind: "list", items: ["Event type, date, timings and city", "Guest count and profile", "Venue name and contact, with load-in times", "Budget band, if you are comfortable sharing it", "Decision date and how you will choose"] },
      { kind: "h", text: "Ask every vendor" },
      { kind: "list", items: ["What exactly is included, and what is extra?", "Are taxes included?", "Payment schedule and cancellation terms", "Who will be on site, and their phone number", "Backup plan if equipment or people fail"] },
      { kind: "h", text: "Category-specific" },
      { kind: "table", head: ["Vendor", "Also ask"], rows: [
        ["Caterer", "Minimum plate count, tasting, service staff ratio, live counters, leftover policy"],
        ["Decor", "Flower varieties and season, set-up and tear-down time, what is reused"],
        ["Stage and AV", "LED size and pitch, sound coverage, power needs, technicians on show day"],
        ["Photo and video", "Number of shooters, delivery timelines, raw files, drone permissions"],
        ["Artistes", "Set length, rider, sound requirements, travel and stay"],
        ["Hotel", "F&B minimum, room release policy, early check-in, corkage, sound curfew"],
      ] },
    ],
  },
];

export function findResource(slug: string) {
  return resources.find((r) => r.slug === slug);
}
