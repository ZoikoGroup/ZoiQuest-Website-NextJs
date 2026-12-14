import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PILLARS = [
  {
    label: "Relevance:",
    text: " how well a listing matches the search.",
  },
  {
    label: "Distance:",
    text: " how far it is from the searcher. You can’t change this.",
  },
  {
    label: "Prominence:",
    text: " how well known it appears to be.",
  },
];

/** Section 07 — IMAGE BAND (Relevance, distance and prominence) */
export default function RelevanceBand() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0A3A40]">
      <Image
        src="/images/improve-local-presence/relevance-band-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(7, 40, 44, 0.90) 0%, rgba(7, 40, 44, 0.50) 100%)",
        }}
      />

      <div className={`relative z-10 ${CONTAINER} py-20 lg:py-[131px]`}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[540fr_520fr] xl:gap-[160px]">
          <Reveal>
            <div className="flex flex-col gap-3.5">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
                / How local results are shaped
              </p>
              <SplitText
                as="h2"
                lines={["Relevance, distance and", "prominence"]}
                className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-white sm:text-[44px] sm:leading-[47.52px]"
              />
              <p className="text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
                Providers describe these three ideas in general terms. We
                <br className="hidden md:inline" /> explain them. We don’t claim
                control over any of them.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <ul className="flex flex-col gap-4">
              {PILLARS.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3.5 text-[15px] leading-6 text-white/90"
                >
                  <Image
                    src="/images/improve-local-presence/icons/band-check.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="mt-[1px] size-[22px] shrink-0"
                  />
                  <span>
                    <strong className="font-bold">{item.label}</strong>
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
