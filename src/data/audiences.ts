export type Audience = {
  slug: string;
  name: string; // how they'd describe themselves
  short: string; // card label
  headline: string;
  sub: string;
  image: string;
  imageAlt: string;
  example: string; // a prompt for the composer
  suggestions?: string[]; // other prompts shown under the composer
  worries: { title: string; body: string }[];
  help: { title: string; body: string; href: string; cta: string }[];
  eventTypes: string[];
  partner?: boolean; // supply side
};

export const audiences: Audience[] = [
  {
    slug: "corporate",
    name: "Corporate teams",
    short: "Conferences, dealer meets, offsites and awards for companies",
    headline: "Plan the company event without starting from a blank sheet.",
    sub: "HR, sales, marketing and admin teams use eventsisus to size a budget, compare destinations and brief the right partners before anyone books a hall.",
    image: "/img/awards-stage.webp",
    imageAlt: "A lit awards stage at a corporate event",
    example: "Dealer meet for 300 people in Udaipur, 2 days, premium",
    suggestions: ["Annual conference for 400 delegates in Mumbai, 1 day", "Awards night for 250 people in Kolkata, luxe", "Incentive trip to Dubai for 60 top performers, 4 days"],
    worries: [
      { title: "A budget you can defend", body: "Finance asks how you got to the number. Every line on an eventsisus cost sheet shows its basis: guests, days, rooms and the range for each." },
      { title: "Comparing like with like", body: "Agency quotes arrive in different formats. Send one structured brief so every proposal answers the same questions." },
      { title: "No time to research", body: "Destination write-ups, run-of-show templates and success checklists for the events companies run most." },
    ],
    help: [
      { title: "Build the cost sheet", body: "Guests, days, city and feel in, a line-by-line indicative budget out.", href: "/plan?t=dealer-meet", cta: "Open the planner" },
      { title: "Compare destinations", body: "Udaipur, Goa, Dubai or Bali for your offsite: seasons, flights and what to watch.", href: "/destinations", cta: "See destinations" },
      { title: "Brief the partners you pick", body: "Your brief goes only to the providers you choose.", href: "/enquire", cta: "Send a brief" },
    ],
    eventTypes: ["conference", "dealer-meet", "offsite", "awards-night", "product-launch", "incentive-trip"],
  },
  {
    slug: "small-business",
    name: "Small businesses",
    short: "Store openings, customer meets and anniversaries on a budget",
    headline: "Make a small budget look like a big launch.",
    sub: "Opening a showroom, hosting customers or celebrating ten years? Get a realistic cost, a checklist and local partners without paying an agency to tell you what things cost.",
    image: "/img/lawn-celebration.webp",
    imageAlt: "Guests at an evening lawn celebration",
    example: "Store opening for 100 guests in Kolkata, simple budget",
    suggestions: ["Customer meet for 80 people in Bhubaneswar, 1 day", "Tenth anniversary party for 150 guests in Pune", "Showroom launch for 200 guests in Guwahati, premium"],
    worries: [
      { title: "Not knowing what is normal", body: "Is ₹40,000 for decor fair? Indicative ranges by city and tier show you where a quote sits before you negotiate." },
      { title: "Footfall on the day", body: "Our store-launch guide covers offers, local promotion and contact capture so the event keeps paying back." },
      { title: "Doing it all yourself", body: "A step-by-step checklist from four weeks out to the morning of the opening." },
    ],
    help: [
      { title: "Price it in a minute", body: "Pick store launch, set your guests and city.", href: "/plan?t=store-launch&q=essential", cta: "Price my event" },
      { title: "Read the launch guide", body: "What makes a store opening work, and what to skip.", href: "/guides/store-launch", cta: "Read the guide" },
      { title: "Ask the assistant", body: "Questions about permissions, decor or giveaways, answered in plain words.", href: "/assistant", cta: "Ask a question" },
    ],
    eventTypes: ["store-launch", "private-party", "birthday"],
  },
  {
    slug: "families",
    name: "Families planning a wedding",
    short: "Weddings, sangeets and receptions, planned with the family",
    headline: "Your daughter's wedding, without the spreadsheet at midnight.",
    sub: "See what each function will cost, which months work in which city, and what to book first. Then bring in a planner, or do it yourself with our checklists.",
    image: "/img/stage-dance.webp",
    imageAlt: "Dancers performing on a lit stage at a family celebration",
    example: "My daughter's wedding in Kolkata for 500 guests in February",
    suggestions: ["Destination wedding in Udaipur for 250 guests, 3 days, luxe", "Sangeet night for 200 guests in Delhi, premium", "Reception for 800 guests in Kolkata in January"],
    worries: [
      { title: "How much it will really cost", body: "Venue and catering, decor, photography, rooms for outstation guests. Line by line, for your city and the feel you want." },
      { title: "What to book first", body: "Muhurat dates book out early. Our wedding guide tells you what to lock six months out and what can wait." },
      { title: "Keeping everyone comfortable", body: "Older relatives, outstation guests and late-night sound rules. The caveats most families learn too late." },
    ],
    help: [
      { title: "Cost every function", body: "Wedding, sangeet and reception, each on its own sheet.", href: "/plan?t=wedding", cta: "Plan the wedding" },
      { title: "Destination weddings", body: "Udaipur, Jaipur, Goa or Kerala: when to go and what it takes.", href: "/destinations", cta: "Compare places" },
      { title: "Talk to a planner", body: "Hand over the whole thing, or just the hard parts.", href: "/support", cta: "Get planning help" },
    ],
    eventTypes: ["wedding", "sangeet", "reception"],
  },
  {
    slug: "sponsored-events",
    name: "Sponsored event organisers",
    short: "Concerts, expos and public events funded by sponsors",
    headline: "Build the event sponsors want to be part of.",
    sub: "Cost the production, structure sponsorship tiers and plan licences and safety for ticketed and sponsored events.",
    image: "/img/live-band.webp",
    imageAlt: "A live band performing on a concert stage",
    example: "Sponsored concert for 2000 people in Kolkata, 1 day",
    suggestions: ["Ticketed music night for 5000 people in Bengaluru", "Brand launch for 300 guests in Mumbai, luxe", "Food festival for 3000 visitors in Kolkata, 2 days"],
    worries: [
      { title: "Production costs that run away", body: "Stage, LED and sound scale fast with crowd size. The planner shows how much each choice moves the total." },
      { title: "Licences on time", body: "Police, fire, excise and music licences, with the lead times that catch first-time organisers." },
      { title: "Packages sponsors say yes to", body: "Title, powered-by and associate tiers with deliverables that are easy to report back on." },
    ],
    help: [
      { title: "Cost the production", body: "Crowd, days and city in, production budget out.", href: "/plan?t=concert", cta: "Cost the show" },
      { title: "Concert guide", body: "Success factors, a timeline and the licences you need.", href: "/guides/concert", cta: "Read the guide" },
      { title: "Get sponsor support", body: "eventsisus can help originate sponsors for qualifying events.", href: "/enquire?topic=sponsorship", cta: "Ask about sponsors" },
    ],
    eventTypes: ["concert", "college-fest", "product-launch"],
  },
  {
    slug: "college-fests",
    name: "College unions and fest committees",
    short: "Fests, pro-nights and campus events run by students",
    headline: "Run a fest your juniors will try to beat.",
    sub: "A realistic production budget, a sponsor-ready plan and a timeline that leaves room for exams.",
    image: "/img/tribute-act.webp",
    imageAlt: "A performer on stage at a campus pro-night",
    example: "College fest for 3000 students, 2 days, simple budget",
    suggestions: ["Pro-night for 5000 students in Kolkata, 1 day", "Tech fest for 2000 students in Pune, 3 days", "Farewell party for 300 students, simple budget"],
    worries: [
      { title: "Sponsors before spending", body: "Most fests are paid for by sponsors. Start with the budget so you know what to ask for." },
      { title: "The pro-night", body: "Which acts fit which budget, and what their riders really cost." },
      { title: "Safety and permissions", body: "Crowd control, medical cover and the permissions a big night needs." },
    ],
    help: [
      { title: "Fest budget", body: "Stage, sound, artistes and branding for your crowd.", href: "/plan?t=college-fest", cta: "Budget the fest" },
      { title: "Artiste fee bands", body: "What bands, DJs, comedians and singers typically charge.", href: "/discover#artistes", cta: "See fee bands" },
      { title: "Fest guide", body: "Twelve weeks out to the last sponsor report.", href: "/guides/college-fest", cta: "Read the guide" },
    ],
    eventTypes: ["college-fest", "concert"],
  },
  {
    slug: "parties",
    name: "People planning a party",
    short: "Birthdays, anniversaries and get-togethers at home or out",
    headline: "Throw the party. Skip the planning headache.",
    sub: "A first birthday, a fiftieth or a reunion. See what it costs, pick the bits you want and find people who do them well.",
    image: "/img/lawn-celebration.webp",
    imageAlt: "Friends celebrating at an outdoor party",
    example: "Birthday party for 60 guests at home in Kolkata",
    suggestions: ["First birthday for 120 guests in Kolkata, premium", "Fiftieth anniversary dinner for 80 guests in Delhi", "School reunion for 150 people in Mandarmani, 2 nights"],
    worries: [
      { title: "A sensible budget", body: "Caterer, decor, cake and music, priced for your city." },
      { title: "Not running the kitchen yourself", body: "How many service staff you need, and what to ask a home caterer." },
      { title: "One moment people remember", body: "Ideas for the cake cut, the speech or the surprise." },
    ],
    help: [
      { title: "Price the party", body: "Guests and city in, cost out.", href: "/plan?t=birthday&q=essential", cta: "Price my party" },
      { title: "Party guide", body: "A short checklist for home and venue parties.", href: "/guides/birthday", cta: "Read the guide" },
      { title: "Ask the assistant", body: "Themes, menus and timings for your crowd.", href: "/assistant", cta: "Ask now" },
    ],
    eventTypes: ["birthday", "private-party"],
  },
  {
    slug: "venues",
    name: "Hotels and venues",
    short: "Fill your halls and rooms with qualified event enquiries",
    headline: "Get event briefs that already know the budget.",
    sub: "Every eventsisus enquiry arrives with guests, dates, a costed brief and the customer's own choice to contact you. List your venue and reach planners before they shortlist.",
    image: "/img/townhall-moment.webp",
    imageAlt: "A full banquet hall during a corporate event",
    example: "",
    worries: [
      { title: "Enquiries that never convert", body: "Customers on eventsisus have already sized their budget. You see the brief before you quote." },
      { title: "Paying for listings that sit idle", body: "Listing is free. Commission applies only when business closes through the platform." },
      { title: "Being found fairly", body: "Search and routing carry no paid placement. Good fit and good reviews decide who is shown." },
    ],
    help: [
      { title: "Claim your venue profile", body: "Add halls, capacities, packages and photos.", href: "/partners/join?type=venue", cta: "List my venue" },
      { title: "How fees work", body: "Indicative commission ranges, finalised in your partner agreement.", href: "/partners#fees", cta: "See partner fees" },
    ],
    eventTypes: [],
    partner: true,
  },
  {
    slug: "vendors",
    name: "Vendors and artistes",
    short: "Decor, AV, catering, photography, artistes and speakers",
    headline: "Be the name on the shortlist.",
    sub: "Decorators, caterers, AV and LED companies, photographers, performers and speakers: claim your profile and receive briefs from customers who picked you.",
    image: "/img/aerial-act.webp",
    imageAlt: "An aerial performer suspended above a stage",
    example: "",
    worries: [
      { title: "Unclear briefs", body: "Enquiries come with guests, dates, city and an indicative budget." },
      { title: "Racing to the bottom", body: "Customers compare against realistic ranges, not the cheapest quote they found." },
      { title: "Getting started", body: "Artistes, performers and AV crews can list straight away. Light, sound and LED partners are validated before going live." },
    ],
    help: [
      { title: "Claim your profile", body: "Free to list. Visibility grows as you complete events.", href: "/partners/join?type=vendor", cta: "Claim my profile" },
      { title: "See partner fees", body: "Commission only on business that closes through eventsisus.", href: "/partners#fees", cta: "How fees work" },
    ],
    eventTypes: [],
    partner: true,
  },
  {
    slug: "planners",
    name: "Event agencies and planners",
    short: "Run your clients' events on eventsisus tools",
    headline: "Your agency, with better tools and more briefs.",
    sub: "Use the cost sheet builder, templates and the vendor network for your own clients, and receive briefs from customers who want a full-service planner.",
    image: "/img/group-shanghai.webp",
    imageAlt: "A corporate group on an incentive trip abroad",
    example: "",
    worries: [
      { title: "Hours lost on first estimates", body: "Draft an indicative cost sheet for a client in minutes, then refine it with your own rates." },
      { title: "Finding vendors in a new city", body: "Search verified partners by city and category." },
      { title: "Steady pipeline", body: "Customers who ask for full planning can choose you." },
    ],
    help: [
      { title: "Join as a planner", body: "Profile, portfolio and the cities you cover.", href: "/partners/join?type=planner", cta: "Join as a planner" },
      { title: "Become a territory partner", body: "Represent eventsisus in your city or state.", href: "/partners#territory", cta: "Territory partners" },
    ],
    eventTypes: [],
    partner: true,
  },
];

export function findAudience(slug: string) {
  return audiences.find((a) => a.slug === slug);
}
