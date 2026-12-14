import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DIMENSIONS: {
  title: string;
  description: ReactNode;
  icon: string;
}[] = [
  {
    title: "Purpose",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          What the data may be used for, such as
        </span>
        <br className="hidden lg:inline" /> analysis, display or training.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/dim-1.svg",
  },
  {
    title: "Territory",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Where the use is allowed. It&apos;s never
        </span>
        <br className="hidden lg:inline" /> assumed to be worldwide.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/dim-2.svg",
  },
  {
    title: "Term & validity",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          When the grant starts and ends. Once it
        </span>
        <br className="hidden lg:inline" /> expires, it no longer covers
        anything.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/dim-3.svg",
  },
  {
    title: "Medium & channel",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Screen, API, file or print. Each may be
        </span>
        <br className="hidden lg:inline" /> treated differently.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/dim-4.svg",
  },
  {
    title: "Recipients",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Who may receive it: your team, your
        </span>
        <br className="hidden lg:inline" /> clients or the public.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/dim-5.svg",
  },
  {
    title: "Sublicensing",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Whether onward permission can be
        </span>
        <br className="hidden lg:inline" /> passed on. Usually it can&apos;t.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/dim-6.svg",
  },
];

/** Section 08 — License terms (Six things every grant defines) */
export default function LicenseDimensions() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_460px] lg:gap-10 min-[1400px]:grid-cols-[638px_538px] min-[1400px]:justify-between">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / License terms
              </p>

              <SplitText
                as="h2"
                lines={["Six things every grant", "defines"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[13px] leading-[22px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
                <span className="xl:whitespace-nowrap">
                  We don&apos;t assume any of these for a source. We also
                  don&apos;t claim unrestricted global
                </span>
                <br className="hidden xl:inline" /> grants or default licence
                periods.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="relative aspect-[538/303] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/data-rights-and-licensing/license-terms.png"
                alt="Six license terms checked for every data source"
                fill
                sizes="(min-width: 1400px) 538px, (min-width: 1024px) 460px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3">
          {DIMENSIONS.map((card, index) => (
            <Reveal key={card.title} delay={index * 50}>
              <div className="flex min-h-[126px] items-start gap-4 rounded-[18px] border border-[#E3ECEC] bg-white p-5 min-[1400px]:p-[25px]">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#E2F7F4]">
                  <Image
                    src={card.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>

                <div className="min-w-0">
                  <h3 className="text-[18px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-[18.5px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[13px] min-[1400px]:leading-[21.5px] min-[1400px]:tracking-[-0.01em]">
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
