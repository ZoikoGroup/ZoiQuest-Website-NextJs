import {
  PricingHero,
  PricingPlansProposed,
  PricingBillingCurrency,
  PricingCompareCapabilities,
  PricingFeatureDefinitions,
  PricingUsageLimits,
  PricingHonestByDesign,
  PricingSecurityAndDataRights,
  PricingAlreadyCustomer,
  PricingEnterpriseProcurement,
  PricingTalkToUs,
  PricingTermsAndPolicies,
  PricingOfferUpdates,
  PricingFaq,
} from "@/components/pricing";

export default function PricingPage() {
  return (
    <main>
      <PricingHero />
      <PricingPlansProposed />
      <PricingBillingCurrency />
      <PricingCompareCapabilities />
      <PricingFeatureDefinitions />
      <PricingUsageLimits />
      <PricingHonestByDesign />
      <PricingSecurityAndDataRights />
      <PricingAlreadyCustomer />
      <PricingEnterpriseProcurement />
      <PricingTalkToUs />
      <PricingTermsAndPolicies />
      <PricingOfferUpdates />
      <PricingFaq />
    </main>
  );
}
