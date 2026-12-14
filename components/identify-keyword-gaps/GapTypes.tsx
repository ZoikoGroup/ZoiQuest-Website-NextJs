import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const GAP_TYPES = [
  {
    stripColor: "#00C8B8",
    icon: "/images/identify-keyword-gaps/icons/gap-coverage.svg",
    title: "Coverage",
    description: (
      <>
        Owned content may not
        <br className="hidden min-[1400px]:inline" /> address the question at
        all.
      </>
    ),
    badge: "Candidate",
  },
  {
    stripColor: "#10535A",
    icon: "/images/identify-keyword-gaps/icons/gap-visibility.svg",
    title: "Visibility",
    description: (
      <>
        A relevant page exists but
        <br className="hidden min-[1400px]:inline" /> is weakly observed.
      </>
    ),
    badge: "Diagnose",
  },
  {
    stripColor: "#8F6209",
    icon: "/images/identify-keyword-gaps/icons/gap-intent.svg",
    title: "Intent",
    description: (
      <>
        Page and searcher want
        <br className="hidden min-[1400px]:inline" /> different things.
      </>
    ),
    badge: "Mismatch",
  },
  {
    stripColor: "#0F7A70",
    icon: "/images/identify-keyword-gaps/icons/gap-emerging.svg",
    title: "Emerging",
    description: (
      <>
        New topic with limited,
        <br className="hidden min-[1400px]:inline" /> early evidence.
      </>
    ),
    badge: "Monitor",
  },
  {
    stripColor: "#9AA9AB",
    icon: "/images/identify-keyword-gaps/icons/gap-unknown.svg",
    title: "Unknown",
    description: (
      <>
        Coverage, access or
        <br className="hidden min-[1400px]:inline" /> sample is incomplete.
      </>
    ),
    badge: "Not comparable",
  },
];

/** Section 04 — GAP TYPES (Five states, kept distinct) */
export default function GapTypes() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Gap types
            </p>
            <SplitText
              as="h2"
              text="Five states, kept distinct"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="mt-[15px] max-w-[660px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Each carries a plain-language status, and “unknown” is a real
              answer.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {GAP_TYPES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 65}>
              <article className="flex h-full min-h-[248px] flex-col overflow-hidden rounded-[20px] border border-[#DCE8E8] bg-white">
                <div
                  className="h-2 w-full shrink-0"
                  style={{ backgroundColor: item.stripColor }}
                />

                <div className="flex flex-1 flex-col px-[21px] pb-[23px] pt-6">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <h3 className="mt-3.5 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>

                  <p className="mt-3.5 text-[15px] leading-6 text-[#4A5F62]">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-3.5">
                    <span className="inline-flex h-[27px] items-center rounded-[8px] bg-[#E0F4F1] px-2.5 text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.04em] text-[#10535A]">
                      {item.badge}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
