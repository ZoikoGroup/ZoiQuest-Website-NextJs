"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/security-overview/icons/";

const FAQS = [
  {
    q: "Does ZoiQuest support single sign-on and multi-factor authentication?",
    a: "Enterprise identity and multi-factor options depend on your plan, the release and technical validation. We'll list supported options and identity providers here only once each has been verified and signed off.",
  },
  {
    q: "Is my data encrypted?",
    a: "Encryption in transit and at rest are control families evaluated separately for each product component, environment and data class — including backups and logs — rather than making a blanket \"all data\" claim. Specific protocol versions and exceptions are named only once engineering evidence is signed off.",
  },
  {
    q: "Is ZoiQuest SOC 2 or ISO 27001 certified?",
    a: "No independent certification is displayed yet (status: Not assessed). We reference public frameworks such as NIST CSF 2.0, OWASP ASVS 5.0 and NIST SP 800-207 during design and planning, and we show a certification or mark only once current, scoped, third-party evidence and permission to use it exist.",
  },
  {
    q: "Can one customer's workspace access another's?",
    a: "Each customer workspace sits behind its own tenant boundary, and object-level permissions are checked on the server at the time of access rather than relying on client-side labels. Restricted audit and architecture evidence is separated again from tenant workspaces and the public site.",
  },
  {
    q: "How will I hear about a security incident?",
    a: "Detection alerts go through triage first to determine whether an incident occurred and verify scoped impact. Once confirmed, legal and communications teams approve a factual, versioned notice based on approved policies and circumstances — without promising arbitrary notification windows.",
  },
  {
    q: "Do ZoiQuest security statements cover ZoikoVertex?",
    a: "No. ZoiQuest and ZoikoVertex are separate products with separate identity boundaries, grants and human-approval policies. Claims made on this ZoiQuest overview do not extend to ZoikoVertex automatically.",
  },
] as const;

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Security questions, answered plainly
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Frequently asked"
            className={`mt-3 ${H2}`}
          />
        </div>

        <div className="mx-auto mt-14 max-w-[860px] divide-y divide-[#D9E5E5] border-b border-[#D9E5E5]">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={item.q} delay={0.03 * i}>
                <div>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-8 text-left"
                  >
                    <span className="text-[18px] font-bold leading-[1.4] text-[#0C2E30] sm:text-[19px]">
                      {item.q}
                    </span>
                    <Image
                      src={`${ICON}faq-chevron.svg`}
                      alt=""
                      width={20}
                      height={20}
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      unoptimized
                    />
                  </button>
                  {isOpen ? (
                    <p className="pb-6 pr-8 text-[15px] leading-[1.65] text-[#51696B]">
                      {item.a}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
