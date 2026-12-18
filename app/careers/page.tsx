import {
  CareersHero,
  CareersSections,
  CareersLearnMoreSection,
  CareersFaqSection,
  CareersStayCuriousCtaSection,
} from "@/components/careers";

export default function CareersPage() {
  return (
    <main>
      <CareersHero />
      <CareersSections />
      <CareersLearnMoreSection />
      <CareersFaqSection />
      <CareersStayCuriousCtaSection />
    </main>
  );
}
