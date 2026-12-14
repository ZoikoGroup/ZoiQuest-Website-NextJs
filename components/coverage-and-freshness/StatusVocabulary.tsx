import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STATUSES = [
  {
    image: "/images/coverage-and-freshness/status-covered.png",
    label: "Covered",
    description: "A signed, rights-cleared record exists for this scope.",
  },
  {
    image: "/images/coverage-and-freshness/status-limited.png",
    label: "Limited",
    description: "Partly covered. The gaps are described.",
  },
  {
    image: "/images/coverage-and-freshness/status-not-assessed.png",
    label: "Not assessed",
    description: "No evidence has been reviewed for this scope yet.",
  },
  {
    image: "/images/coverage-and-freshness/status-preliminary.png",
    label: "Preliminary",
    description: "Recent data that may change as collection completes.",
  },
  {
    image: "/images/coverage-and-freshness/status-stale.png",
    label: "Stale or paused",
    description: "Past its freshness threshold, or the source is paused.",
  },
  {
    image: "/images/coverage-and-freshness/status-withheld.png",
    label: "Withheld",
    description: "Not shown for rights or privacy reasons.",
  },
];

/** Section 05 — Status vocabulary (Six labels, always in words) */
export default function StatusVocabulary() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[15px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Status vocabulary
              </p>
              <SplitText
                as="h2"
                text="Six labels, always in words"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Status is never shown by colour alone. Each label has a plain
                explanation.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {STATUSES.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 65}>
              <article className="flex h-full min-h-[303px] flex-col overflow-hidden rounded-[28px] border border-[#DCE8E8] bg-white">
                <div className="relative aspect-[398/170] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={item.image}
                    alt={item.label}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-[22px]">
                  <span className="inline-flex h-[29px] w-fit items-center rounded-full bg-[#E0F4F1] px-3.5 text-[13px] font-bold leading-[16.57px] text-[#10535A]">
                    {item.label}
                  </span>

                  <p className="mt-2.5 text-[15px] leading-6 text-[#4A5F62]">
                    {item.description}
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
