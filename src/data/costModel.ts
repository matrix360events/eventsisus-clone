// Indicative unit costs, Tier-1 Indian metro baseline, in INR, excluding GST.
// These are planning ranges drawn from typical market rates, not quotes.
// Every figure the platform shows carries a "recheck with vendors" caveat.

export type Tier = "essential" | "premium" | "luxe";
export type ItemKey =
  | "venue_fb"
  | "stay"
  | "stage_av"
  | "decor"
  | "entertainment"
  | "photo_video"
  | "travel"
  | "ground"
  | "gifting"
  | "branding"
  | "production";

type R = [number, number];

export const tiers: { key: Tier; label: string; note: string }[] = [
  { key: "essential", label: "Essential", note: "Good banquet or hotel, clean production, no frills" },
  { key: "premium", label: "Premium", note: "Upscale hotel, designed stage, a known act" },
  { key: "luxe", label: "Luxe", note: "Five-star or palace, signature design, headline talent" },
];

export const itemMeta: Record<ItemKey, { label: string; hint: string }> = {
  venue_fb: { label: "Venue, food and beverage", hint: "Per guest, per day. Banquet package or hotel F&B minimum." },
  stay: { label: "Rooms", hint: "Room nights for guests who stay. Twin sharing for teams." },
  stage_av: { label: "Stage, light, sound and LED", hint: "Stage build, LED wall, sound, lighting and technicians." },
  decor: { label: "Decor and florals", hint: "Entrance, stage backdrop, table styling, florals and props." },
  entertainment: { label: "Artistes, speakers and acts", hint: "Performer or speaker fees. Travel and riders extra." },
  photo_video: { label: "Photo and video", hint: "Photographers, videographers and same-day edits." },
  travel: { label: "Flights or trains", hint: "Return tickets per traveller." },
  ground: { label: "Local transport", hint: "Coaches, cars and airport transfers." },
  gifting: { label: "Gifts, kits and favours", hint: "Welcome kits, delegate bags, return gifts." },
  branding: { label: "Branding, print and invitations", hint: "Backdrops, standees, badges, invites, signage." },
  production: { label: "Production, permissions and contingency", hint: "Crew, licences, insurance and a buffer you will use." },
};

export const unit: Record<Exclude<ItemKey, "production" | "travel">, Record<Tier, { base?: R; perHead?: R }>> = {
  venue_fb: {
    essential: { perHead: [1100, 1800] },
    premium: { perHead: [2200, 3800] },
    luxe: { perHead: [4500, 8500] },
  },
  stay: {
    essential: { base: [3500, 6500] },
    premium: { base: [7500, 14000] },
    luxe: { base: [16000, 40000] },
  },
  stage_av: {
    essential: { base: [35000, 70000], perHead: [150, 300] },
    premium: { base: [100000, 200000], perHead: [300, 600] },
    luxe: { base: [300000, 600000], perHead: [600, 1200] },
  },
  decor: {
    essential: { base: [25000, 60000], perHead: [100, 250] },
    premium: { base: [80000, 200000], perHead: [300, 700] },
    luxe: { base: [300000, 800000], perHead: [900, 2200] },
  },
  entertainment: {
    essential: { base: [25000, 80000] },
    premium: { base: [150000, 500000] },
    luxe: { base: [600000, 2500000] },
  },
  photo_video: {
    essential: { base: [20000, 45000] },
    premium: { base: [60000, 140000] },
    luxe: { base: [180000, 450000] },
  },
  ground: {
    essential: { perHead: [500, 1200] },
    premium: { perHead: [900, 1800] },
    luxe: { perHead: [1800, 3500] },
  },
  gifting: {
    essential: { perHead: [250, 700] },
    premium: { perHead: [900, 2500] },
    luxe: { perHead: [3000, 8000] },
  },
  branding: {
    essential: { base: [10000, 30000], perHead: [30, 80] },
    premium: { base: [40000, 120000], perHead: [80, 200] },
    luxe: { base: [150000, 400000], perHead: [200, 500] },
  },
};

export const travelPerHead: Record<"domestic" | "international", Record<Tier, R>> = {
  domestic: { essential: [6000, 12000], premium: [8000, 15000], luxe: [12000, 28000] },
  international: { essential: [28000, 50000], premium: [35000, 65000], luxe: [60000, 160000] },
};

export const productionShare: R = [0.06, 0.09];
export const planningFeeShare: R = [0.15, 0.2];
export const GST = 0.18;
