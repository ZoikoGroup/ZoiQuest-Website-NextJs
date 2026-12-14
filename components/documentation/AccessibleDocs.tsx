import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/documentation/";
const ICON = "/images/documentation/icons/";

const CARDS = [
  {
    title: "Captions & transcripts",
    description:
      "Every walkthrough video includes accurate captions and a full text transcript.",
    image: "accessible-captions.webp",
    icon: "acc-captions.svg",
  },
  {
    title: "Keyboard friendly",
    description:
      "Headings, code blocks and skip links work cleanly with keyboard navigation and screen readers.",
    image: "accessible-keyboard.webp",
    icon: "acc-keyboard.svg",
  },
  {
    title: "Works on mobile",
    description:
      "Readable type, zero horizontal traps and tables that wrap cleanly on smaller screens.",
    image: "accessible-mobile.webp",
    icon: "acc-mobile.svg",
  },
] as const;

export default function AccessibleDocs() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[580px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Accessible by default
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Readable for everyone, on any device"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[420px] text-[16px] leading-[1.6] text-[#51696B]">
              Designed to WCAG 2.2 AA. That&apos;s a design target, not a
              certification.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.05 * i}>
              <div className="group relative flex h-[400px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#07282C] p-7 text-white">
                <Image
                  src={`${IMG}${card.image}`}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07282C] via-[#07282C]/65 to-transparent"
                />
                <div className="relative z-10">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                    <Image
                      src={`${ICON}${card.icon}`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-[22px] font-bold leading-[1.25] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#D7E6E6]">
                    {card.description}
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
