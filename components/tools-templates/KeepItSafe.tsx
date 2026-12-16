import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SAFETY_CARDS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "No passwords or tokens",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Templates never ask for account logins or API
        </span>
        <br className="hidden xl:inline" /> keys.
      </>
    ),
    image: "/images/tools-templates/safe-no-passwords.webp",
    icon: "/images/tools-templates/icons/safe-1.svg",
  },
  {
    title: "Leave out private data",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Redact customer details before sharing a
        </span>
        <br className="hidden xl:inline" /> finished report.
      </>
    ),
    image: "/images/tools-templates/safe-private-data.webp",
    icon: "/images/tools-templates/icons/safe-2.svg",
  },
  {
    title: "Sample values are labelled",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Anything marked &ldquo;Specimen&rdquo; is an example, not a
        </span>
        <br className="hidden xl:inline" /> real figure.
      </>
    ),
    image: "/images/tools-templates/safe-specimen.webp",
    icon: "/images/tools-templates/icons/safe-3.svg",
  },
];

/** Section 11 — Keep it safe (Your data stays yours) */
export default function KeepItSafe() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Keep it safe
              </p>

              <SplitText
                as="h2"
                text="Your data stays yours"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#51696B] xl:text-[16px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
              <span className="xl:whitespace-nowrap">
                Templates never ask for logins or private files. Keep
                confidential
              </span>
              <br className="hidden xl:inline" /> details out of anything you
              share.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-3 min-[1400px]:gap-6">
          {SAFETY_CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 60}>
              <article className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[20px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(min-width: 1400px) 397px, (min-width: 1024px) 31vw, 100vw"
                  className="pointer-events-none object-cover"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 25%, rgba(7, 40, 44, 0.95) 68%)",
                  }}
                />

                <div className="relative z-10 p-5 min-[1400px]:p-7">
                  <span className="flex size-11 items-center justify-center rounded-[12px] bg-white/[0.14]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <h3 className="mt-4 text-[18px] font-bold leading-[24px] text-white min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-[13.5px] font-normal leading-[21.5px] text-[#D2E6E6] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px]">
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
