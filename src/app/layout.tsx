import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AssistantDock from "@/components/AssistantDock";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", axes: ["wdth"], display: "swap" });
const sans = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://eventsisus.com"),
  title: { default: "eventsisus: plan any event in India, from one sentence", template: "%s | eventsisus" },
  description:
    "Describe your event and get an indicative cost sheet, a plan and the right partners. Corporate events, weddings, parties, college fests and sponsored events across India and abroad.",
  openGraph: { siteName: "eventsisus", type: "website", locale: "en_IN", images: ["/img/stage-dance.webp"] },
  robots: { index: false, follow: false }, // preview: switch on at launch
};

export const viewport: Viewport = { themeColor: "#17123b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-marigold text-ink px-4 py-2 rounded-lg">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <AssistantDock />
      </body>
    </html>
  );
}
