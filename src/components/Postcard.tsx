import Link from "next/link";
import type { Place } from "@/data/places";

const tone: Record<string, string> = {
  getaway: "from-[#23734f] to-[#1d1550]",
  destination: "from-[#c81d65] to-[#2a1f6b]",
  international: "from-[#f3a712] to-[#c81d65]",
  metro: "from-[#2a1f6b] to-[#17123b]",
  city: "from-[#2a1f6b] to-[#17123b]",
};

const kindLabel: Record<string, string> = {
  getaway: "Weekend getaway",
  destination: "Destination in India",
  international: "Short-haul abroad",
  metro: "Metro",
  city: "City",
};

export default function Postcard({ place, size = "md" }: { place: Place; size?: "md" | "lg" }) {
  return (
    <Link
      href={`/destinations/${place.slug}`}
      className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${tone[place.kind]} text-white p-5 flex flex-col justify-between ${size === "lg" ? "min-h-72" : "min-h-56"}`}
    >
      <span aria-hidden className="beam pointer-events-none absolute -top-10 right-6 h-[160%] w-24 bg-gradient-to-b from-white/25 to-transparent blur-xl" />
      <span className="relative text-sm text-white/75">{kindLabel[place.kind]}</span>
      <div className="relative">
        <h3 className={`display-xl ${size === "lg" ? "text-6xl" : "text-5xl"} group-hover:translate-x-1 transition-transform`}>{place.name}</h3>
        <p className="mt-3 text-sm text-white/85">{place.bestMonths ? `Best ${place.bestMonths}` : place.region}</p>
      </div>
    </Link>
  );
}
