import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/release-notes/";
const ICON = "/images/release-notes/icons/";

const DATES = [
  {
    icon: `${ICON}date-shipped.svg`,
    title: "Shipped",
    text: "When the change went live.",
    highlight: false,
  },
  {
    icon: `${ICON}date-published.svg`,
    title: "Published",
    text: "When the note was posted here.",
    highlight: false,
  },
  {
    icon: `${ICON}date-effective.svg`,
    title: "Effective",
    text: "When a deprecation or removal takes hold.",
    highlight: false,
  },
  {
    icon: `${ICON}date-revised.svg`,
    title: "Revised",
    text: "When the note was last corrected.",
    highlight: true,
  },
] as const;

export default function FourDates() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / Dates that mean something
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Four dates, never mixed up"
              className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[17px] leading-[1.65] text-[#B7CCCD]">
              When something shipped isn&apos;t the same as when we wrote about
              it. Each date comes from real deployment records.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[1fr_495px] lg:gap-12">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DATES.map((item, i) => (
              <Reveal key={item.title} delay={0.05 * i}>
                <article
                  className={`flex h-full flex-col justify-between gap-4 rounded-[16px] border p-6 ${
                    item.highlight
                      ? "border-[#10535A] bg-[#10535A]"
                      : "border-[#1E4448] bg-[#133236]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] ${
                        item.highlight ? "bg-white/14" : "bg-[#1B4A4F]"
                      }`}
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                      />
                    </div>
                    <h3 className="text-[19px] font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p
                    className={`text-[15px] leading-[1.5] ${
                      item.highlight ? "text-[#D2E6E6]" : "text-[#B7CCCD]"
                    }`}
                  >
                    {item.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="min-w-0">
            <div className="relative h-[260px] overflow-hidden rounded-[20px] sm:h-[300px] lg:h-full">
              <Image
                src={`${IMG}dates-timeline.webp`}
                alt="Release and deployment calendar review"
                fill
                sizes="(max-width: 1024px) 100vw, 495px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
