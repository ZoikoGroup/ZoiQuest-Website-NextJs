import type { Metadata } from "next";
import {
  AudienceTabs,
  ComparisonRules,
  Cta,
  DefinitionsStrip,
  Faq,
  Firewall,
  Hero,
  MethodGates,
  OpportunityTaxonomy,
  PriceAvailability,
  ProductDetailGuidance,
  ProductTree,
  ReviewJourney,
  SpecimenInsight,
} from "@/components/explore-commerce-demand";

export const metadata: Metadata = {
  title: "Explore Commerce Demand | ZoiQuest",
  description:
    "Explore potential product and category demand with evidence-grade commerce intelligence, product structure clarity and strict measurement discipline.",
};

export default function ExploreCommerceDemandPage() {
  return (
    <>
      <Hero />
      <DefinitionsStrip />
      <AudienceTabs />
      <MethodGates />
      <ProductTree />
      <PriceAvailability />
      <ComparisonRules />
      <SpecimenInsight />
      <OpportunityTaxonomy />
      <ProductDetailGuidance />
      <Firewall />
      <ReviewJourney />
      <Faq />
      <Cta />
    </>
  );
}
