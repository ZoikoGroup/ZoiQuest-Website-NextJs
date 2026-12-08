import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";

const FACTORS = [
  {
    title: "Cohort change",
    text: "Add or remove a competitor and every share moves.",
    image: `${IMG}interpret-cohort-change.webp`,
    alt: "Cohort change illustration",
  },
  {
    title: "Sampling drift",
    text: "A different sample of queries or answers can change the result.",
    image: `${IMG}interpret-sampling-drift.webp`,
    alt: "Sampling drift illustration",
  },
  {
    title: "Weighting",
    text: "Count, position and volume weighting tell different stories.",
    image: `${IMG}interpret-weighting.webp`,
    alt: "Weighting illustration",
  },
  {
    title: "Source change",
    text: "A provider update can shift a series with no real change.",
    image: `${IMG}interpret-source-change.webp`,
    alt: "Source change illustration",
  },
];

/** Section 7 — Interpret with care (Why a share can move without anything "happening") */
export default function InterpretCarefully() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="flex min-w-0 flex-1 flex-col gap-4">
              <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
                / Interpret with care
              </p>
              <SplitText
                as="h2"
                text="Why a share can move without anything “happening”"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>
            <p className="max-w-[520px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px] lg:flex-1">
              Changes in relative visibility do not prove a cause.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {FACTORS.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <article className="group relative flex h-[380px] items-end overflow-hidden rounded-[28px] bg-[#0B3D44] p-3">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 298px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="relative z-10 flex w-full flex-col gap-1.5 rounded-[20px] bg-white p-5 shadow-sm">
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-6 text-[#4A5F62]">
                    {item.text}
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
