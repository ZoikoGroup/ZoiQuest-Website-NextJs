import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DEFINITIONS: {
  term: string;
  description: ReactNode;
  icon: string;
  dashed?: boolean;
}[] = [
  {
    term: "Decision",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          The result of a policy evaluation: allow,
        </span>
        <br className="hidden lg:inline" /> deny or review.
      </>
    ),
    icon: "/images/audit-and-decision/icons/def-1.svg",
  },
  {
    term: "Action",
    description: "The operation a decision may permit.",
    icon: "/images/audit-and-decision/icons/def-2.svg",
  },
  {
    term: "Attempt",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          An observed try at carrying out the
        </span>
        <br className="hidden lg:inline" /> action.
      </>
    ),
    icon: "/images/audit-and-decision/icons/def-3.svg",
  },
  {
    term: "Observation",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          What a named source reported, and
        </span>
        <br className="hidden lg:inline" /> when.
      </>
    ),
    icon: "/images/audit-and-decision/icons/def-4.svg",
  },
  {
    term: "Provenance",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Which source, rule and actor a record
        </span>
        <br className="hidden lg:inline" /> traces back to.
      </>
    ),
    icon: "/images/audit-and-decision/icons/def-5.svg",
  },
  {
    term: "Correction",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          A new entry added alongside the
        </span>
        <br className="hidden lg:inline" /> original, never written over it.
      </>
    ),
    icon: "/images/audit-and-decision/icons/def-6.svg",
  },
  {
    term: "Gap",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          A known period or source with no
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          records, shown openly rather than
        </span>
        <br className="hidden lg:inline" /> hidden.
      </>
    ),
    icon: "/images/audit-and-decision/icons/def-7.svg",
    dashed: true,
  },
];

/** Section 02 — Definitions (Seven words, used precisely) */
export default function Glossary() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[380px_1fr] xl:grid-cols-[410px_1fr] xl:gap-12 min-[1400px]:grid-cols-[498px_678px] min-[1400px]:justify-between">
          <Reveal>
            <div className="relative aspect-[498/622] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/audit-and-decision/glossary-audit.png"
                alt="Precision audit definitions"
                fill
                sizes="(min-width: 1400px) 498px, (min-width: 1024px) 410px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Definitions
              </p>

              <SplitText
                as="h2"
                text="Seven words, used precisely"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[14px] leading-[24px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[16px] min-[1400px]:leading-[28.05px] min-[1400px]:tracking-[-0.01em]">
                <span className="xl:whitespace-nowrap">
                  Audit language is easy to blur. These definitions keep a
                  decision, an action and the
                </span>
                <br className="hidden xl:inline" /> evidence for each one clearly
                apart.
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {DEFINITIONS.map((item) => (
                  <div
                    key={item.term}
                    className={`flex items-start gap-3.5 rounded-[14px] border p-4 min-[1400px]:px-[19px] min-[1400px]:py-[17px] ${
                      item.dashed
                        ? "min-h-[123px] border-dashed border-[#BFD3D3] bg-[#FBFDFD]"
                        : "min-h-[102px] border-[#E3ECEC] bg-white"
                    }`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-0.5 size-5 shrink-0"
                    />
                    <div className="min-w-0">
                      <dt className="text-[16px] font-bold leading-[21.86px] text-[#0C2E30]">
                        {item.term}
                      </dt>
                      <dd className="mt-1 text-[11.5px] leading-[18.5px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[13.5px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.01em]">
                        {item.description}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
