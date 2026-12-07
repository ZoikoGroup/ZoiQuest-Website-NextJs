import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SIGNALS = [
  {
    icon: "/images/improve-local-presence/icons/signal-website.svg",
    title: "Website",
    text: "Your own pages and their details.",
  },
  {
    icon: "/images/improve-local-presence/icons/signal-profile.svg",
    title: "Business profile",
    text: "The place record on a provider.",
  },
  {
    icon: "/images/improve-local-presence/icons/signal-map.svg",
    title: "Map results",
    text: "Local pack and map placements.",
  },
  {
    icon: "/images/improve-local-presence/icons/signal-reviews.svg",
    title: "Reviews",
    text: "Rights, sentiment and sampling limits.",
  },
  {
    icon: "/images/improve-local-presence/icons/signal-content.svg",
    title: "Local organic content",
    text: "Pages useful for place-based intent.",
  },
];

/** Section 08 — SIGNAL FAMILIES + ZERO (Five signals, never one score) */
export default function SignalFamilies() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[14.875px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Signal families
              </p>
              <SplitText
                as="h2"
                lines={["Five signals, never one", "score"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Each is observed and explained by its own method. A
                <br className="hidden md:inline" /> combined score appears only
                with a published methodology.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-2 lg:mt-16">
          {SIGNALS.map((item, i) => (
            <Reveal key={item.title} delay={i * 65}>
              <div className="flex min-h-[95px] items-center gap-5 rounded-[18px] border border-[#DCE8E8] bg-white px-6 py-[21px]">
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
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-6 text-[#4A5F62]">
                    {item.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
