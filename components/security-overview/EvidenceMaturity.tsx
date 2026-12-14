import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/security-overview/icons/";

const STAGES = [
  {
    num: "01",
    icon: `${ICON}maturity-proposed.svg`,
    title: "Proposed",
    text: "A design intent or architectural requirement. Never worded as operational.",
    fullWidth: false,
  },
  {
    num: "02",
    icon: `${ICON}maturity-in-validation.svg`,
    title: "In validation",
    text: "The control is being assessed and its evidence isn't signed yet. Kept off public claims.",
    fullWidth: false,
  },
  {
    num: "03",
    icon: `${ICON}maturity-evidenced.svg`,
    title: "Evidenced",
    text: "Owner-signed scope, date, exceptions and approved wording. Allows a qualified public statement.",
    fullWidth: false,
  },
  {
    num: "04",
    icon: `${ICON}maturity-restricted.svg`,
    title: "Restricted",
    text: "Evidence exists but is shared only with entitled reviewers. Only a public-safe summary appears here.",
    fullWidth: false,
  },
  {
    num: "05",
    icon: `${ICON}maturity-expired.svg`,
    title: "Expired",
    text: "The scope, control or evidence is out of date. The wording is withdrawn and a correction note is published.",
    fullWidth: true,
  },
] as const;

export default function EvidenceMaturity() {
  return (
    <section id="maturity" className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="max-w-[820px]">
          <Reveal>
            <p className="text-[14px] font-bold text-[#00C8B8]">
              / Evidence maturity
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Every claim says how far it has been proven"
            className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
          />
          <Reveal delay={0.08}>
            <p className="mt-4 text-[17px] leading-[28px] text-[#B7CCCD]">
              Each status is spelled out in text, with no colour-only dots and
              no confidence scores. We publish a statement only after the
              implementation facts and the approved disclosure both exist.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((stage, i) => (
            <Reveal
              key={stage.num}
              delay={0.05 * i}
              className={
                stage.fullWidth ? "sm:col-span-2 lg:col-span-4" : "min-w-0"
              }
            >
              <article className="flex h-full flex-col gap-4 rounded-[16px] border border-[#1E4448] bg-[#133236] p-[25px]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex size-10 items-center justify-center rounded-[10px] bg-[#1B4A4F]">
                    <Image
                      src={stage.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                    />
                  </div>
                  <span className="text-[13px] text-[#7FA3A5]">{stage.num}</span>
                </div>
                <h3 className="text-[19px] font-bold text-white">
                  {stage.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-[#B7CCCD]">
                  {stage.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
