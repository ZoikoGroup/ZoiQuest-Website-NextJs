import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DISTINCTIONS = [
  "Country or territory",
  "Website interface language",
  "Observed query language",
  "Region or sub-area, only where supported",
];

/** Section 06 — Place and language (The language you read in is not the market you measure) */
export default function PlaceLanguage() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Place and language
              </p>
              <SplitText
                as="h2"
                lines={[
                  "The language you read in",
                  "is not the market you",
                  "measure",
                ]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[560px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Country, site language, query language and region are four
                separate things. None is inferred from another.
              </p>

              <ul className="mt-9 flex flex-col gap-2.5">
                {DISTINCTIONS.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Image
                      src="/images/coverage-and-freshness/icons/place-check.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px] shrink-0"
                    />
                    <span className="text-[16px] leading-[20.4px] text-[#07282C]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="relative aspect-[588/440] w-full overflow-hidden rounded-[32px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
              <Image
                src="/images/coverage-and-freshness/place-signs.png"
                alt="Signs in several languages"
                fill
                sizes="(min-width: 1400px) 588px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
