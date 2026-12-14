import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STATES = [
  {
    image: "/images/coverage-and-freshness/unknown-empty.png",
    alt: "Empty shelf",
    title: "Unknown or no listing",
    description:
      "No eligible public record exists. No number appears, and certainly not a zero.",
  },
  {
    image: "/images/coverage-and-freshness/unknown-closed.png",
    alt: "Closed door",
    title: "Restricted",
    description:
      "A source is withheld for rights or privacy. The page does not reveal that it exists, or its name.",
  },
];

/** Section 11 — Unknown and restricted (Nothing shown is not the same as nothing there) */
export default function UnknownRestricted() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[15px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Unknown and restricted
              </p>
              <SplitText
                as="h2"
                lines={["Nothing shown is not the", "same as nothing there"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                We never fill a gap with a zero.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          {STATES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 90}>
              <article className="flex h-full min-h-[429px] flex-col overflow-hidden rounded-[32px] border border-[#DCE8E8] bg-white">
                <div className="relative aspect-[606/280] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 608px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-[24px] font-bold leading-[31.2px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-6 text-[#4A5F62]">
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
