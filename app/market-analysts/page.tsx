import {
  MarketContextHero,
  MarketContextSections,
  MarketContextContinuation,
  ReadyToCompareCTA,
} from "@/components/market-analysts";

export default function MarketPage() {
  return (
    <main>
      <MarketContextHero />
      <MarketContextSections />
      <MarketContextContinuation />
      <ReadyToCompareCTA />
    </main>
  );
}
