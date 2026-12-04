// Categories of talent and suppliers with indicative fee bands (INR, per event,
// excluding travel, stay, rider and GST). Bands are planning ranges, not quotes.

export type TalentCategory = {
  slug: string;
  name: string;
  group: "Music" | "Performance" | "Comedy and hosting" | "Speakers";
  band: [number, number];
  goodFor: string;
  note: string;
};

export const talent: TalentCategory[] = [
  { slug: "dj", name: "DJ with basic console", group: "Music", band: [25000, 150000], goodFor: "Parties, sangeets, after-dinner sets", note: "Club-name DJs charge far more; sound system usually extra." },
  { slug: "acoustic-duo", name: "Acoustic duo or trio", group: "Music", band: [30000, 120000], goodFor: "Cocktails, dinners, intimate weddings", note: "Ask for a set list that suits a mixed-age crowd." },
  { slug: "cover-band", name: "Bollywood or retro cover band", group: "Music", band: [80000, 450000], goodFor: "Dealer meets, galas, receptions", note: "Bands need a proper stage and sound check time." },
  { slug: "sufi", name: "Sufi or ghazal ensemble", group: "Music", band: [100000, 600000], goodFor: "Weddings, corporate dinners", note: "Works best with seated audiences and good acoustics." },
  { slug: "folk", name: "Regional folk ensemble", group: "Music", band: [40000, 250000], goodFor: "Welcome evenings, destination events", note: "Baul, Rajasthani, Bhangra or Kerala troupes add local colour." },
  { slug: "playback", name: "Known playback singer", group: "Music", band: [800000, 6000000], goodFor: "Gala nights, fest pro-nights, big weddings", note: "Riders, sound specs and travel can add 30 to 60%." },
  { slug: "dance-troupe", name: "Choreographed dance troupe", group: "Performance", band: [50000, 300000], goodFor: "Openers, award walk-ins, sangeets", note: "Custom choreography needs two to three weeks." },
  { slug: "aerial", name: "Aerial or acrobatic act", group: "Performance", band: [80000, 400000], goodFor: "Launch reveals, gala openers", note: "Needs rigging points and venue approval." },
  { slug: "tribute", name: "Tribute or theme act", group: "Performance", band: [60000, 350000], goodFor: "Themed nights, dealer meets", note: "Check rights for character costumes." },
  { slug: "magician", name: "Close-up magician or mentalist", group: "Performance", band: [30000, 200000], goodFor: "Cocktails, networking breaks", note: "Walk-around formats work better than stage for small groups." },
  { slug: "anchor", name: "Professional anchor or emcee", group: "Comedy and hosting", band: [30000, 250000], goodFor: "Award nights, conferences, weddings", note: "The single most underrated booking at any show." },
  { slug: "standup", name: "Clean corporate stand-up comic", group: "Comedy and hosting", band: [75000, 800000], goodFor: "Gala nights, offsites", note: "Share audience details so material lands; ask for a clean set." },
  { slug: "motivational", name: "Motivational or leadership speaker", group: "Speakers", band: [75000, 1000000], goodFor: "Sales meets, offsites, conferences", note: "Brief on the audience, not just the topic." },
  { slug: "industry", name: "Industry expert or practitioner", group: "Speakers", band: [50000, 400000], goodFor: "Conferences, knowledge sessions", note: "Practitioners often value the audience more than the fee." },
  { slug: "sports", name: "Sports personality", group: "Speakers", band: [500000, 5000000], goodFor: "Launches, dealer meets", note: "Appearances are usually time-boxed; photo sessions are negotiated." },
  { slug: "celebrity", name: "Film or TV celebrity appearance", group: "Speakers", band: [1500000, 20000000], goodFor: "Launches, large public events", note: "Endorsement rights are a separate contract from an appearance." },
];

export const supplierCategories = [
  { name: "Venues and banquet halls", note: "Hotels, banquets, lawns, convention centres, heritage properties." },
  { name: "Caterers", note: "In-house and outside caterers, live counters, regional specialists." },
  { name: "Decor and florals", note: "Stage backdrops, entrances, florals, themed sets." },
  { name: "Stage, light, sound and LED", note: "Validated before going live: technical capability is checked." },
  { name: "Photo and video", note: "Candid, documentary, same-day edits, drone with permissions." },
  { name: "Artistes and performers", note: "Open listing: bands, singers, troupes, comics, anchors." },
  { name: "Speakers", note: "Motivational, industry and celebrity speakers." },
  { name: "Travel and transport", note: "Group air, coaches, cars and airport assistance." },
  { name: "Gifting and print", note: "Delegate kits, trophies, invitations and signage." },
  { name: "Planners and agencies", note: "Full-service planners who run the event for you." },
];
