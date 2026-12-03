import type { Metadata } from "next";
import {
  Attribution,
  Audience,
  Challenge,
  ChannelRoles,
  Channels,
  Cta,
  Disclosures,
  EvidenceBanner,
  Faq,
  Hero,
  Overlap,
  Questions,
  Separations,
  Shift,
} from "@/components/organic-paid-coordination";

export const metadata: Metadata = {
  title: "Organic + Paid Coordination | ZoiQuest Search Intelligence",
  description:
    "Connect organic discovery and paid signals. Understand how search results, AI answers, free commerce listings and paid placements fit together — with the method and limits of each signal visible.",
};

export default function OrganicPaidCoordinationPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — The urge to add it all into one number */}
      <Challenge />
      {/* Section 3 — Different surfaces, different units */}
      <Channels />
      {/* Section 4 — Coordinate at the topic level don't conflate the metrics */}
      <Shift />
      {/* Section 5 — The questions coordination raises */}
      <Questions />
      {/* Section 6 — The separations that keep it true */}
      <Separations />
      {/* Section 7 — Overlap lives in topics, not totals */}
      <Overlap />
      {/* Section 8 — Attribution is not incrementality */}
      <Attribution />
      {/* Section 9 — When each channel earns its place */}
      <ChannelRoles />
      {/* Section 10 — The people balancing channels */}
      <Audience />
      {/* Section 11 — What must be disclosed before any comparison */}
      <Disclosures />
      {/* Section 12 — Coordinate the channels. Never conflate the numbers. */}
      <EvidenceBanner />
      {/* Section 13 — Organic + paid coordination FAQ */}
      <Faq />
      {/* Section 14 — Ready to coordinate channels without conflating them? */}
      <Cta />
    </div>
  );
}
