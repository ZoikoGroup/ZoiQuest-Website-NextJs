import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/help-center/";
const ICON = "/images/help-center/icons/";

const CARDS = [
  {
    title: "Always in the same place",
    description: "Help and contact links sit in the same spot across the site.",
    image: "acc-same-place.webp",
    icon: "acc-place.svg",
  },
  {
    title: "Screen reader friendly",
    description:
      'Search results and "no results" are announced without losing your place.',
    image: "acc-screen-reader.webp",
    icon: "acc-reader.svg",
  },
  {
    title: "Zoom without breaking",
    description:
      "Answers reflow at 320px and 400% zoom, and nothing hides behind hover.",
    image: "acc-zoom.webp",
    icon: "acc-zoom.svg",
  },
] as const;

export default function AccessibleHelp() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[638px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Help for everyone
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Easy to reach, on every page"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[530px] text-[17px] leading-[1.65] text-[#51696B]">
              Designed to WCAG 2.2 AA, including consistent help. That&apos;s a
              design target, not a certification.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.05 * i}>
              <article className="group relative flex h-[400px] flex-col justify-end overflow-hidden rounded-[20px] bg-[#07282C] p-7 text-white">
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
      </div>
    </section>
  );
}
