import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TRUST_CARDS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "Fictional brands",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Examples use made-up companies like
        </span>
        <br className="hidden lg:inline" /> &ldquo;Northpeak&rdquo;, never real
        customers.
      </>
    ),
    image: "/images/learning-library/trust-brands.webp",
    icon: "/images/learning-library/icons/trust-1.svg",
  },
  {
    title: "Specimen numbers",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Sample figures are marked so they can&apos;t be
        </span>
        <br className="hidden lg:inline" /> quoted as real.
      </>
    ),
    image: "/images/learning-library/trust-numbers.webp",
    icon: "/images/learning-library/icons/trust-2.svg",
  },
  {
    title: "No fake screenshots",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          We don&apos;t show staged screenshots as if they
        </span>
        <br className="hidden lg:inline" /> were real search results.
      </>
    ),
    image: "/images/learning-library/trust-screenshots.webp",
    icon: "/images/learning-library/icons/trust-3.svg",
  },
];

/** Section 10 — Examples you can trust (Sample data is always labelled) */
export default function SampleDataTrust() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Examples you can trust
              </p>

              <SplitText
                as="h2"
                lines={["Sample data is always", "labelled"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#51696B] lg:text-[17px] lg:leading-[28.05px]">
              <span className="min-[1400px]:whitespace-nowrap">
                Every example uses invented brands and numbers, so nobody
              </span>
              <br className="hidden min-[1400px]:inline" /> mistakes a teaching
              case for a real result.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-3 min-[1400px]:gap-6">
          {TRUST_CARDS.map((card, index) => (
            <Reveal key={card.title} delay={index * 60}>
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

                  <h3 className="mt-4 text-[19px] font-bold leading-[25.95px] tracking-normal text-white">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-[15px] font-normal leading-[23.25px] tracking-normal text-[#D2E6E6]">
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
