import type { Metadata } from "next";
import {
  AccessibleContact,
  ChannelDirectory,
  ExampleRoutes,
  Faq,
  Hero,
  IssueCategories,
  OtherContacts,
  PrepareDontShare,
  RecogniseUs,
  RegionLanguage,
  RequestFormSpecimen,
  RoutingFlow,
  SelfServiceFirst,
  TrueReceipt,
} from "@/components/contact-support";

export const metadata: Metadata = {
  title: "Contact Support | ZoiQuest",
  description:
    "Official ZoiQuest support routes: security verification, issue categories, channel status directory, routing flow, request form preview, preparation checklist, and FAQs.",
};

export default function ContactSupportPage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <RecogniseUs />
      <IssueCategories />
      <RoutingFlow />
      <ChannelDirectory />
      <SelfServiceFirst />
      <RequestFormSpecimen />
      <TrueReceipt />
      <ExampleRoutes />
      <PrepareDontShare />
      <RegionLanguage />
      <AccessibleContact />
      <OtherContacts />
      <Faq />
    </main>
  );
}
