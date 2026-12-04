import type { ItemKey, Tier } from "./costModel";

export type Family = "Corporate" | "Weddings and family" | "Parties" | "Campus and public";

export type EventType = {
  slug: string;
  name: string;
  family: Family;
  oneLine: string;
  defaults: { guests: number; days: number; tier: Tier; stay: boolean; place: string };
  // multiplier per cost line; missing = not included by default
  items: Partial<Record<ItemKey, number>>;
  occupancy: number; // guests per room
  successFactors: { title: string; body: string }[];
  timeline: { when: string; tasks: string[] }[];
  caveats: string[];
  keywords: string[];
};

export const eventTypes: EventType[] = [
  {
    slug: "conference",
    name: "Conference or summit",
    family: "Corporate",
    oneLine: "A day or two of sessions, speakers and networking for customers, partners or the industry.",
    defaults: { guests: 250, days: 1, tier: "premium", stay: false, place: "kolkata" },
    items: { venue_fb: 1, stage_av: 1.2, decor: 0.6, entertainment: 0.5, photo_video: 1, branding: 1.4, gifting: 0.7, ground: 0.2 },
    occupancy: 2,
    successFactors: [
      { title: "One clear promise", body: "Decide the single thing a delegate should walk away with. Every session, speaker and break should serve it." },
      { title: "Speakers chosen for the room", body: "A famous name fills seats; a relevant one changes minds. Brief every speaker on the audience, not just the topic." },
      { title: "Registration that never queues", body: "Pre-printed badges or QR check-in, more desks than you think, and a help desk that is not the registration desk." },
      { title: "Breaks long enough to network", body: "Most delegates come for the people. Twenty-minute breaks are too short; plan thirty to forty." },
      { title: "Follow-up within 48 hours", body: "Send slides, recordings and a short feedback form while the event is still fresh." },
    ],
    timeline: [
      { when: "12 weeks out", tasks: ["Fix objective, audience and date", "Shortlist and block the venue", "Approach keynote speakers"] },
      { when: "8 weeks out", tasks: ["Confirm agenda and speakers", "Open registrations", "Brief stage and AV vendor with a draft run-of-show"] },
      { when: "4 weeks out", tasks: ["Finalise stage design and branding", "Lock F&B menus", "Confirm delegate travel and rooms if needed"] },
      { when: "1 week out", tasks: ["Collect all presentations", "Print badges and signage", "Rehearse transitions with the show caller"] },
      { when: "On the day", tasks: ["Tech rehearsal before doors", "Run to the clock; protect the breaks", "Capture photos, videos and quotes"] },
      { when: "After", tasks: ["Send thank-yous and content", "Survey delegates", "Reconcile vendor bills against the estimate"] },
    ],
    caveats: [
      "Hotel F&B packages often carry a minimum guarantee; pay for the number you guarantee, not the number who come.",
      "LED walls and line arrays are priced per day including setup days.",
      "Speaker fees rarely include travel, stay or the rider.",
    ],
    keywords: ["conference", "summit", "seminar", "convention", "symposium", "forum", "knowledge"],
  },
  {
    slug: "dealer-meet",
    name: "Dealer or channel partner meet",
    family: "Corporate",
    oneLine: "Recognise and energise the people who sell for you, with a business session and a big night.",
    defaults: { guests: 300, days: 2, tier: "premium", stay: true, place: "kolkata" },
    items: { venue_fb: 1, stay: 1, stage_av: 1.3, decor: 1, entertainment: 1.2, photo_video: 1, branding: 1.2, gifting: 1.2, ground: 1, travel: 0 },
    occupancy: 2,
    successFactors: [
      { title: "Recognition with names", body: "Dealers remember being called on stage. Get the award list right, spelt right, with photos for every winner." },
      { title: "A business story they can repeat", body: "New schemes, targets and products, told simply enough that a dealer can explain them to his own team." },
      { title: "A gala they talk about", body: "One strong act beats three average ones. Match the artiste to the region and the language of the audience." },
      { title: "Family-friendly where it matters", body: "Many dealers bring family. Plan seating, food and timings with that in mind." },
      { title: "Logistics that feel personal", body: "Airport pick-ups, room keys ready and a welcome kit with their name on it." },
    ],
    timeline: [
      { when: "12 weeks out", tasks: ["Fix budget per dealer and qualifying criteria", "Choose city or destination", "Block rooms and the banquet"] },
      { when: "8 weeks out", tasks: ["Confirm artiste and anchor", "Design the stage and awards format", "Start dealer invitations and RSVP tracking"] },
      { when: "4 weeks out", tasks: ["Finalise award list and citations", "Order trophies and gifts", "Plan transfers and rooming list"] },
      { when: "1 week out", tasks: ["Rehearse award flow and walk-ups", "Print name cards and certificates", "Brief hotel on dietary needs"] },
      { when: "On the day", tasks: ["Morning business session", "Awards with photo moments", "Gala and dinner"] },
      { when: "After", tasks: ["Share winner photos within a day", "Send thank-you messages", "Close out billing"] },
    ],
    caveats: [
      "Artiste fees exclude travel, stay, rider and sound requirements.",
      "Trophy and gift lead times can be four weeks or more.",
      "Rooming lists change until the last day; agree a release policy with the hotel.",
    ],
    keywords: ["dealer", "distributor", "channel", "partner meet", "retailer", "sales meet", "trade partner"],
  },
  {
    slug: "offsite",
    name: "Team offsite or retreat",
    family: "Corporate",
    oneLine: "Take the team out of the office to think, plan and bond.",
    defaults: { guests: 60, days: 2, tier: "premium", stay: true, place: "mandarmani" },
    items: { venue_fb: 1, stay: 1, stage_av: 0.4, decor: 0.4, entertainment: 0.5, photo_video: 0.6, ground: 1, gifting: 0.8, branding: 0.4 },
    occupancy: 2,
    successFactors: [
      { title: "A reason to be there", body: "An offsite without a clear outcome becomes a holiday with slides. Write the three decisions you want by the end." },
      { title: "A facilitator who is not the boss", body: "People speak more freely when someone neutral runs the room." },
      { title: "Activities that create stories", body: "Team challenges, a cooking class or a trek give people something to talk about for months." },
      { title: "Space to switch off", body: "Leave free time. Tired teams do not plan well." },
      { title: "A plan that survives Monday", body: "End with owners and dates, and share them within the week." },
    ],
    timeline: [
      { when: "8 weeks out", tasks: ["Agree outcomes with leadership", "Choose a place within easy reach", "Block rooms"] },
      { when: "4 weeks out", tasks: ["Book facilitator and activities", "Build the agenda", "Confirm transport"] },
      { when: "1 week out", tasks: ["Share agenda and packing note", "Prepare materials", "Confirm dietary needs"] },
      { when: "On the days", tasks: ["Start with the why", "Mix work and play", "Close with owners and dates"] },
      { when: "After", tasks: ["Circulate decisions", "Share photos", "Review spend"] },
    ],
    caveats: [
      "Adventure activities need waivers and insurance.",
      "Resorts may have minimum-night rules on weekends.",
    ],
    keywords: ["offsite", "off-site", "retreat", "team outing", "team building", "strategy meet", "workation"],
  },
  {
    slug: "awards-night",
    name: "Awards night or gala",
    family: "Corporate",
    oneLine: "A ceremony and dinner that makes winners feel like stars.",
    defaults: { guests: 400, days: 1, tier: "premium", stay: false, place: "kolkata" },
    items: { venue_fb: 1, stage_av: 1.5, decor: 1.3, entertainment: 1.2, photo_video: 1.2, branding: 1, gifting: 0.6 },
    occupancy: 2,
    successFactors: [
      { title: "Pace above all", body: "Award shows die in the gaps. Script walk-ups, keep citations short, and use music for every entry." },
      { title: "A host who reads the room", body: "A good anchor rescues a slow moment and keeps the energy up between categories." },
      { title: "Winners lit and photographed", body: "Every winner deserves a lit stage and a clean photo against branding." },
      { title: "Dinner that does not wait for the show", body: "Open the bar early and plan dinner service so guests are not hungry through the awards." },
    ],
    timeline: [
      { when: "10 weeks out", tasks: ["Fix categories and jury", "Book venue and anchor", "Design the show"] },
      { when: "6 weeks out", tasks: ["Open nominations", "Book the act", "Brief stage and LED"] },
      { when: "2 weeks out", tasks: ["Final winners list (sealed)", "Trophies and citations", "Script and cue sheet"] },
      { when: "On the night", tasks: ["Full rehearsal", "Show call from a single desk", "Photo wall for winners"] },
    ],
    caveats: ["LED content must be ready a day early.", "Live performance and recorded music each need the right licences."],
    keywords: ["award", "awards", "gala", "felicitation", "recognition night", "annual day"],
  },
  {
    slug: "product-launch",
    name: "Product or brand launch",
    family: "Corporate",
    oneLine: "Unveil something new to media, customers or the market.",
    defaults: { guests: 200, days: 1, tier: "premium", stay: false, place: "mumbai" },
    items: { venue_fb: 1, stage_av: 1.5, decor: 1.4, entertainment: 0.8, photo_video: 1.3, branding: 1.6, gifting: 0.8 },
    occupancy: 2,
    successFactors: [
      { title: "One reveal moment", body: "Design the whole evening around the second the product appears. Everything else is set-up for it." },
      { title: "Content built for social", body: "The room is small; the internet is big. Plan the shots, the hashtags and the creators before the day." },
      { title: "Hands on, not just eyes on", body: "Let people touch, try and taste. Demo stations beat speeches." },
      { title: "Media looked after", body: "A press kit, a quiet interview corner and a fast Wi-Fi password." },
    ],
    timeline: [
      { when: "10 weeks out", tasks: ["Define audience and message", "Concept the reveal", "Book venue"] },
      { when: "6 weeks out", tasks: ["Media and influencer list", "Stage and AV design", "Demo stations"] },
      { when: "2 weeks out", tasks: ["Rehearse the reveal", "Press kit ready", "Content plan locked"] },
      { when: "On the day", tasks: ["Reveal", "Interviews", "Live content"] },
      { when: "After", tasks: ["Release photos and video", "Track coverage", "Follow up leads"] },
    ],
    caveats: ["Embargoes and NDAs for media.", "Confetti, smoke and pyro need venue approval."],
    keywords: ["launch", "unveil", "unveiling", "brand launch", "product"],
  },
  {
    slug: "incentive-trip",
    name: "Incentive or reward trip",
    family: "Corporate",
    oneLine: "Reward top performers with travel they could not plan for themselves.",
    defaults: { guests: 80, days: 4, tier: "premium", stay: true, place: "thailand" },
    items: { venue_fb: 1, stay: 1, stage_av: 0.4, decor: 0.4, entertainment: 0.5, photo_video: 0.7, travel: 1, ground: 1, gifting: 0.8, branding: 0.4 },
    occupancy: 2,
    successFactors: [
      { title: "A destination that feels earned", body: "Pick somewhere the winners would talk about, not just somewhere cheap to reach." },
      { title: "One money-can't-buy moment", body: "A private dinner, a yacht evening, a meeting with the CEO. That is what they remember." },
      { title: "Visas and paperwork handled", body: "Start passport and visa checks the week winners are announced." },
      { title: "Food that feels like home", body: "Indian groups abroad need familiar food at least once a day. Brief the hotel early." },
    ],
    timeline: [
      { when: "16 weeks out", tasks: ["Fix qualifying rules", "Choose destination", "Hold flights and rooms"] },
      { when: "10 weeks out", tasks: ["Announce winners", "Passport and visa checks", "Design itinerary"] },
      { when: "4 weeks out", tasks: ["Ticketing", "Rooming list", "Gala night plan"] },
      { when: "On the trip", tasks: ["Airport assistance", "Daily briefings", "Gala and recognition"] },
    ],
    caveats: ["Group fares change fast; ticket early.", "Visa rules for Indian travellers change; check per country.", "Currency moves affect the budget."],
    keywords: ["incentive", "reward trip", "foreign trip", "international trip", "mice"],
  },
  {
    slug: "wedding",
    name: "Wedding",
    family: "Weddings and family",
    oneLine: "From the first ritual to the bidaai, planned so the family can be present.",
    defaults: { guests: 400, days: 2, tier: "premium", stay: false, place: "kolkata" },
    items: { venue_fb: 1, decor: 1.8, stage_av: 0.8, entertainment: 0.8, photo_video: 1.6, gifting: 0.8, branding: 0.6, ground: 0.4 },
    occupancy: 2.5,
    successFactors: [
      { title: "A budget the family has agreed", body: "Decide early who pays for what and where the line is. It prevents the hardest conversations later." },
      { title: "The guest list sets everything", body: "Venue, food, rooms and gifts all scale with the list. Fix it in rounds and stick to the rounds." },
      { title: "Rituals planned with the elders", body: "Muhurat, customs and the pandit's needs come first; decor and entertainment fit around them." },
      { title: "One person runs the day", body: "A coordinator who knows every vendor's phone number lets the parents be parents." },
      { title: "Comfort for older guests", body: "Seating, shade, short walks, washrooms nearby and food that comes on time." },
    ],
    timeline: [
      { when: "6 to 12 months out", tasks: ["Agree budget and guest list rounds", "Fix dates with the muhurat", "Book venue and caterer"] },
      { when: "4 months out", tasks: ["Book photographer, decor and makeup", "Plan functions and outfits", "Block rooms for outstation guests"] },
      { when: "2 months out", tasks: ["Send invitations", "Menu tasting", "Plan sangeet performances"] },
      { when: "2 weeks out", tasks: ["Final numbers to caterer", "Day-wise schedule to all vendors", "Pack ritual items"] },
      { when: "The days", tasks: ["Coordinator on every function", "Vendor payments ready", "Emergency kit at hand"] },
      { when: "After", tasks: ["Settle vendor bills", "Return rentals", "Collect photos and video"] },
    ],
    caveats: [
      "Peak muhurat dates book out a year ahead and cost more.",
      "Caterers price per plate with a minimum count.",
      "Decor quotes often exclude flowers that are out of season.",
      "Sound has to stop by local time limits in most cities.",
    ],
    keywords: ["wedding", "shaadi", "biye", "marriage", "vivah", "daughter's wedding", "son's wedding"],
  },
  {
    slug: "sangeet",
    name: "Sangeet or mehendi night",
    family: "Weddings and family",
    oneLine: "The family's own show night: dances, music and a lot of laughter.",
    defaults: { guests: 200, days: 1, tier: "premium", stay: false, place: "kolkata" },
    items: { venue_fb: 1, decor: 1.2, stage_av: 1, entertainment: 1, photo_video: 1, gifting: 0.4 },
    occupancy: 2.5,
    successFactors: [
      { title: "Choreography booked early", body: "Family performances need weeks of practice. Book a choreographer two months ahead." },
      { title: "A run-order with a host", body: "A tight list of performances with an anchor keeps the night moving and stops it running past midnight." },
      { title: "Sound tuned for the dance floor", body: "Good sound and a DJ who reads a mixed-age crowd matter more than the stage." },
    ],
    timeline: [
      { when: "2 months out", tasks: ["Book venue, choreographer and DJ", "Pick performing groups"] },
      { when: "1 month out", tasks: ["Song list and rehearsals", "Decor theme", "Mehendi artist booked"] },
      { when: "1 week out", tasks: ["Run-order and anchor script", "Dress rehearsal"] },
    ],
    caveats: ["Late-night sound rules apply.", "Mehendi artists charge per hand or per person; get counts right."],
    keywords: ["sangeet", "mehendi", "mehndi", "haldi", "cocktail night"],
  },
  {
    slug: "reception",
    name: "Wedding reception",
    family: "Weddings and family",
    oneLine: "The big welcome: hundreds of guests, one evening, no waiting.",
    defaults: { guests: 600, days: 1, tier: "premium", stay: false, place: "kolkata" },
    items: { venue_fb: 1, decor: 1.5, stage_av: 0.7, entertainment: 0.6, photo_video: 1.2, gifting: 0.3 },
    occupancy: 2.5,
    successFactors: [
      { title: "Flow on the stage", body: "Guests queue to meet the couple. Plan two photographers and a marshal to keep the line moving." },
      { title: "Enough food counters", body: "Long buffet lines spoil receptions. Plan counters for the peak, not the average." },
      { title: "Parking and arrival", body: "A smooth drop-off and valet decide the first impression." },
    ],
    timeline: [
      { when: "4 months out", tasks: ["Venue and caterer", "Decor concept"] },
      { when: "1 month out", tasks: ["Final menu", "Invitations", "Parking plan"] },
      { when: "On the night", tasks: ["Stage marshal", "Counter supervisors", "Gift handling"] },
    ],
    caveats: ["Plate minimums apply.", "Valet and parking may be charged separately."],
    keywords: ["reception", "bou bhat", "boubhat", "boubhaat"],
  },
  {
    slug: "birthday",
    name: "Birthday or milestone party",
    family: "Parties",
    oneLine: "A first birthday, a fiftieth or a surprise for someone special.",
    defaults: { guests: 80, days: 1, tier: "essential", stay: false, place: "kolkata" },
    items: { venue_fb: 1, decor: 1, entertainment: 0.6, photo_video: 0.6, gifting: 0.6, stage_av: 0.3 },
    occupancy: 2,
    successFactors: [
      { title: "Built around the person", body: "Their favourite songs, food and people. The theme should feel like them, not like a catalogue." },
      { title: "One moment for the camera", body: "Cake, speech or surprise: plan it, light it and tell the photographer." },
      { title: "Right length", body: "Three hours is plenty for most parties. Plan the ending as carefully as the start." },
    ],
    timeline: [
      { when: "4 weeks out", tasks: ["Venue or home set-up", "Guest list", "Theme"] },
      { when: "2 weeks out", tasks: ["Cake, decor and entertainer", "Invites"] },
      { when: "On the day", tasks: ["Set-up two hours early", "Cake moment", "Return gifts"] },
    ],
    caveats: ["Home parties may need society permission for sound or parking."],
    keywords: ["birthday", "bday", "anniversary", "milestone", "60th", "50th", "first birthday", "annaprashan", "party at home"],
  },
  {
    slug: "private-party",
    name: "Private or house party",
    family: "Parties",
    oneLine: "A get-together, a reunion or a festival night with people you like.",
    defaults: { guests: 40, days: 1, tier: "essential", stay: false, place: "kolkata" },
    items: { venue_fb: 1, decor: 0.6, entertainment: 0.4, photo_video: 0.3, stage_av: 0.2 },
    occupancy: 2,
    successFactors: [
      { title: "Food that arrives hot", body: "Pick a caterer who serves at home and send them the floor plan." },
      { title: "Music for the crowd you invited", body: "A small DJ set or a live acoustic duo changes the evening." },
      { title: "A host who gets to enjoy it", body: "Hire one service person per 15 guests so you are not running the kitchen." },
    ],
    timeline: [
      { when: "2 weeks out", tasks: ["Guest list", "Caterer", "Music"] },
      { when: "On the day", tasks: ["Set-up", "Service staff briefing"] },
    ],
    caveats: ["Check society rules on sound and parking."],
    keywords: ["party", "get together", "get-together", "reunion", "house party", "cocktail", "diwali party", "christmas party", "new year"],
  },
  {
    slug: "college-fest",
    name: "College fest",
    family: "Campus and public",
    oneLine: "Competitions, pro-nights and sponsors, run by students who also have exams.",
    defaults: { guests: 3000, days: 2, tier: "essential", stay: false, place: "kolkata" },
    items: { stage_av: 2, decor: 0.6, entertainment: 1.5, photo_video: 1, branding: 1.2, venue_fb: 0.08 },
    occupancy: 2,
    successFactors: [
      { title: "Sponsors signed early", body: "Most fests are paid for by sponsors. Start the deck and the calls three months out." },
      { title: "A pro-night that fits the budget", body: "One act that the campus loves beats a big name you cannot afford to stage properly." },
      { title: "Crowd safety", body: "Barricades, entry control, medical team and police permission for large nights." },
      { title: "Teams with clear owners", body: "Every competition, vendor and sponsor has one student owner and one deadline." },
    ],
    timeline: [
      { when: "12 weeks out", tasks: ["Budget and theme", "Sponsor deck and outreach", "College permissions"] },
      { when: "8 weeks out", tasks: ["Pro-night artiste", "Stage and sound vendor", "Competition calendar"] },
      { when: "4 weeks out", tasks: ["Promotions", "Security and medical", "Sponsor deliverables"] },
      { when: "On the days", tasks: ["Entry control", "Sponsor visibility", "Pro-night show call"] },
      { when: "After", tasks: ["Sponsor reports with photos and reach", "Settle accounts"] },
    ],
    caveats: ["Police and fire permission for large crowds.", "Artiste riders can include hospitality and sound specs that cost as much as the fee."],
    keywords: ["fest", "college", "university", "campus", "techfest", "cultural fest", "union"],
  },
  {
    slug: "concert",
    name: "Sponsored concert or public event",
    family: "Campus and public",
    oneLine: "A ticketed or sponsored show for the public, from a club gig to a ground event.",
    defaults: { guests: 2000, days: 1, tier: "premium", stay: false, place: "kolkata" },
    items: { stage_av: 2.5, decor: 0.6, entertainment: 1.6, photo_video: 1, branding: 1.5, venue_fb: 0.1 },
    occupancy: 2,
    successFactors: [
      { title: "Sponsorship tiers that sell", body: "Title, powered-by and associate packages with clear deliverables and a price sponsors can say yes to." },
      { title: "Licences in hand", body: "Police, fire, excise, PPL and IPRS. Missing one can stop the show on the day." },
      { title: "Ticketing and entry", body: "A ticketing partner, entry scanners and enough gates for the crowd you sold." },
      { title: "Safety first", body: "Structural sign-off for stages, barricades and a medical team." },
    ],
    timeline: [
      { when: "16 weeks out", tasks: ["Artiste and venue", "Sponsor packages", "Licence applications"] },
      { when: "8 weeks out", tasks: ["Ticketing live", "Production design", "Marketing"] },
      { when: "2 weeks out", tasks: ["Safety plan", "Sponsor branding", "Crew schedule"] },
    ],
    caveats: ["Music licensing (PPL, IPRS) is separate from artiste fees.", "Entertainment tax and GST rules vary by state."],
    keywords: ["concert", "show", "gig", "music festival", "public event", "sponsored", "ticketed"],
  },
  {
    slug: "store-launch",
    name: "Store opening or small business event",
    family: "Corporate",
    oneLine: "Open a shop, celebrate an anniversary or host customers on a small budget.",
    defaults: { guests: 100, days: 1, tier: "essential", stay: false, place: "kolkata" },
    items: { decor: 1, branding: 1, entertainment: 0.4, photo_video: 0.5, gifting: 0.8, stage_av: 0.3, venue_fb: 0.4 },
    occupancy: 2,
    successFactors: [
      { title: "Footfall plan", body: "Who will come and why: an offer, a celebrity, a free gift or a local influencer." },
      { title: "Shareable entrance", body: "Balloon arch, florals or a photo spot that people post." },
      { title: "Capture contacts", body: "A simple form or QR for customers so the event keeps paying back." },
    ],
    timeline: [
      { when: "4 weeks out", tasks: ["Offer and guest list", "Decor and branding", "Local promotion"] },
      { when: "1 week out", tasks: ["Invites and reminders", "Staff briefing"] },
      { when: "On the day", tasks: ["Opening moment", "Contact capture", "Photos for social"] },
    ],
    caveats: ["Local permissions for road-side decor or sound."],
    keywords: ["store", "shop", "showroom", "opening", "inauguration", "small business", "anniversary sale", "restaurant launch"],
  },
];

export function findEventType(slug?: string | null) {
  if (!slug) return undefined;
  return eventTypes.find((e) => e.slug === slug);
}

export const families: Family[] = ["Corporate", "Weddings and family", "Parties", "Campus and public"];
