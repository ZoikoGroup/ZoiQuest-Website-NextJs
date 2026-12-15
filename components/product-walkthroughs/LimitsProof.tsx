import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/product-walkthroughs/";
const ICON = "/images/product-walkthroughs/icons/";

const CARDS = [
  {
    title: "A screenshot",
    description: "Shows a design, not that the feature exists for you.",
    image: "checking-evidence.webp",
    icon: "limit-screenshot.svg",
  },
  {
    title: "A simulated click",
    description: "Shows a step, not that anything actually happened.",
    image: "limit-click.webp",
    icon: "limit-click.svg",
  },
  {
    title: "A sample chart",
    description: "Synthetic numbers, never a real customer's results.",
    image: "limit-chart.webp",
    icon: "limit-chart.svg",
  },
] as const;

export default function LimitsProof() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / What a walkthrough can&apos;t prove
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="A picture of a feature isn't the feature"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#51696B]">
              Walkthroughs teach how something is meant to work. They
              aren&apos;t evidence that it&apos;s live for your account.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.05 * i}>
              <article className="group relative flex h-[380px] flex-col justify-end overflow-hidden rounded-[20px] bg-[#07282C] p-7 text-white">
                <Image
                  src={`${IMG}${card.image}`}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 25%, rgba(7, 40, 44, 0.95) 68%)",
                  }}
                />
                <div className="relative z-10 flex flex-col gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-white/14 backdrop-blur-sm">
                    <Image
                      src={`${ICON}${card.icon}`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-[19px] font-bold leading-[1.3] text-white">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[#D2E6E6]">
                    {card.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.16}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-center">
            <Image
              src={`${ICON}limit-warn.svg`}
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] shrink-0"
              aria-hidden="true"
            />
            <p className="text-[14px] text-[#8A3A12]">
              Walkthroughs never ask for passwords, tokens, workspace exports or
              business data.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
