"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/home";
import { ChevronDownIcon } from "./icons";
import { CONTAINER, CenteredIntro } from "./ui";

const FAQS: { question: string; answer: ReactNode }[] = [
  {
    question: "Can I quote these definitions?",
    answer:
      "Yes. Link to the term so readers see the current version and its review date. Each term has its own link.",
  },
  {
    question: "Why are some product names marked as provider-specific?",
    answer:
      "Names like AI Overview, AI Mode, ChatGPT Search and Copilot belong to one provider. We keep them tied to that provider so a definition of one product isn't read as true of every AI answer.",
  },
  {
    question: "Is GEO about geography?",
    answer:
      "No. Here GEO means generative engine optimization, a practitioner label for visibility in AI-generated answers. It isn't geographic or local SEO.",
  },
  {
    question: "What if a definition is out of date?",
    answer: (
      <>
        AI products and provider guidance change often. When we update a
        definition we add a dated note saying what changed. If you spot one
        that looks out of date,{" "}
        <Link
          href="/contact-support"
          className="font-bold text-[#0A6B66] underline underline-offset-4"
        >
          let us know
        </Link>
        .
      </>
    ),
  },
  {
    question: "Does the search box send my query anywhere?",
    answer:
      "No. The search runs in your browser and only filters the terms on this page. Nothing you type is saved or sent.",
  },
  {
    question: "Will you add more terms?",
    answer:
      "Yes, as new terms come into common use. Each new term goes through the same sourcing and review before it appears here.",
  },
];

/** Section — ABOUT THE GLOSSARY (Frequently asked) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <CenteredIntro eyebrow="About the glossary" title="Frequently asked" />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `glossary-faq-${idx}`;

              return (
                <div key={item.question} className="border-b border-[#D9E5E5]">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-7 text-left sm:py-[34px]"
                    >
                      <span className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                        {item.question}
                      </span>
                      <ChevronDownIcon
                        className={`size-5 shrink-0 text-[#0C2E30] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div id={panelId} className="pb-7">
                      <p className="text-[15px] leading-[25px] text-[#51696B]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
