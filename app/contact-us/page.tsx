import {
  ContactUsHero,
  ContactUsSections,
  ContactFaqSection,
  TalkToUsCtaSection,
} from "@/components/contact-us";

export default function ContactUsPage() {
  return (
    <main>
      <ContactUsHero />
      <ContactUsSections />
      <ContactFaqSection />
      <TalkToUsCtaSection />
    </main>
  );
}
