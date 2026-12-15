import type { Metadata } from "next";
import { Inter, Manrope, Onest } from "next/font/google";
import {
  BuiltForRoles,
  Faq,
  FormatsSection,
  Hero,
  HowToUse,
  InsideTemplate,
  KeepGoing,
  KeepItSafe,
  ObservingAiAnswers,
  PublishingProcess,
  ReportsThatHoldUp,
  TemplateLibrary,
  WhatATemplateIs,
  WorksheetPreview,
} from "@/components/tools-templates";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope-tpl",
});

const onestTpl = Onest({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-onest-tpl",
});

const interTpl = Inter({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-inter-tpl",
});

export const metadata: Metadata = {
  title: "Tools & Templates | ZoiQuest",
  description:
    "Ready-made structures for SEO and answer-engine work, research notes and stakeholder reports.",
};

export default function ToolsTemplatesPage() {
  return (
    <div
      className={`${manrope.className} ${manrope.variable} ${onestTpl.variable} ${interTpl.variable}`}
    >
      <Hero />
      <WhatATemplateIs />
      <TemplateLibrary />
      <BuiltForRoles />
      <InsideTemplate />
      <WorksheetPreview />
      <ReportsThatHoldUp />
      <ObservingAiAnswers />
      <FormatsSection />
      <HowToUse />
      <KeepItSafe />
      <PublishingProcess />
      <KeepGoing />
      <Faq />
    </div>
  );
}
