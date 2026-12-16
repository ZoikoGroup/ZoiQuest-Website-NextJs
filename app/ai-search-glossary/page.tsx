import type { Metadata } from "next";
import {
  Browse,
  Categories,
  CommonlyConfused,
  Faq,
  GlossaryFilterProvider,
  Hero,
  InsideEntry,
  NextSteps,
  ReviewProcess,
  WhoItsFor,
} from "@/components/search-glossary";

export const metadata: Metadata = {
  title: "AI Search Glossary | ZoiQuest",
  description:
    "A plain-English reference for search, AI answers, retrieval and measurement. Each term has a short definition, the context you need, and a note on what it's often confused with.",
};

export default function AiSearchGlossaryPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* The hero search box, the A–Z bar and the category tables share one
          in-browser filter. */}
      <GlossaryFilterProvider>
        {/* Hero — AI search glossary. Terms, defined plainly. */}
        <Hero />
        {/* Browse — Find a term by letter or by topic */}
        <Browse />
        {/* Who it's for — One shared vocabulary for the whole team */}
        <WhoItsFor />
        {/* Commonly confused — Six pairs people mix up */}
        <CommonlyConfused />
        {/* Categories 1–6 — the glossary itself */}
        <Categories />
      </GlossaryFilterProvider>
      {/* Inside an entry — Open a term for the full picture */}
      <InsideEntry />
      {/* Keeping definitions accurate — Reviewed by people, updated in the open */}
      <ReviewProcess />
      {/* Learn more — Put the terms to work */}
      <NextSteps />
      {/* About the glossary — Frequently asked */}
      <Faq />
    </div>
  );
}
