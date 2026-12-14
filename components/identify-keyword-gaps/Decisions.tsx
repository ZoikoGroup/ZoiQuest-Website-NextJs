import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DECISIONS = [
  {
    icon: "/images/identify-keyword-gaps/icons/decision-improve.svg",
    title: "Improve",
    description: "Strengthen an existing page.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/decision-create.svg",
    title: "Create",
    description: "Add a page where none fits.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/decision-consolidate.svg",
    title: "Consolidate",
    description: "Merge duplicates for one intent.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/decision-monitor.svg",
    title: "Monitor",
    description: "Watch an emerging topic.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/decision-defer.svg",
    title: "Defer",
    description: "Not worth it right now.",
  },
];

/** Section 11 — DECISION (Five outcomes, one human decision) */
export default function Decisions() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
              / Opportunity decision
            </p>
            <SplitText
              as="h2"
              text="Five outcomes, one human decision"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="mt-[15px] max-w-[760px] text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
              Recommendations are advice. Someone accountable chooses, and “no
              gap” is a
              <br className="hidden lg:inline" /> valid result.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {DECISIONS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 65}>
              <article className="flex h-full min-h-[206px] flex-col rounded-[20px] border border-white/10 bg-[#133236] px-6 py-7">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#00C8B8]/[0.14]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>

                <h3 className="mt-3.5 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-white/75">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <div className="mt-12 flex items-start gap-4 rounded-[20px] bg-[#10535A] px-7 py-6 sm:items-center sm:px-8 lg:mt-16">
            <Image
              src="/images/identify-keyword-gaps/icons/decision-info.svg"
              alt=""
              width={22}
              height={22}
              unoptimized
              className="mt-0.5 size-[22px] shrink-0 sm:mt-0"
            />
            <p className="text-[16px] leading-6 text-white">
              <strong className="font-bold">Human review required.</strong>{" "}
              Nothing here publishes, assigns or executes anything for you.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
