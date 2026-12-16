import type { Metadata } from "next";
import {
  AnswerTypes,
  Faq,
  Hero,
  HowAnswersForm,
  Measuring,
  Myths,
  NextSteps,
  Providers,
  SelfCheck,
  SourceEvidence,
  Sources,
  TechnicalBasics,
  WhatAeoMeans,
  WhoItsFor,
  WritingAnswers,
} from "@/components/aeo-guide";

export const metadata: Metadata = {
  title: "AEO Guide | ZoiQuest",
  description:
    "A plain-English guide to answer engine optimization: how answer engines and AI search form answers, how to write clear, well-sourced content people can check, and which shortcuts don't work.",
};

export default function AeoGuidePage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Hero — AEO guide. How answer engines work. */}
      <Hero />
      {/* Who it's for — For anyone whose content answers questions */}
      <WhoItsFor />
      {/* 01 — Clear answers for people, wherever they ask */}
      <WhatAeoMeans />
      {/* 02 — Three ways a question gets answered */}
      <AnswerTypes />
      {/* 03 — From question to answer, in general terms */}
      <HowAnswersForm />
      {/* 04 — Make every claim easy to check */}
      <SourceEvidence />
      {/* 05 — Answer first, then explain */}
      <WritingAnswers />
      {/* 06 — Answer engines still need to reach your page */}
      <TechnicalBasics />
      {/* 07 — Shortcuts that don't work */}
      <Myths />
      {/* 08 — Every provider works differently */}
      <Providers />
      {/* 09 — Five different things, measured separately */}
      <Measuring />
      {/* Quick self-check — Eight questions to ask about your page */}
      <SelfCheck />
      {/* Sources — Where this guide comes from */}
      <Sources />
      {/* 10 — Where to go from here */}
      <NextSteps />
      {/* FAQ — Frequently asked */}
      <Faq />
    </div>
  );
}
