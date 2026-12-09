import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const MISSING_TYPES = [
  {
    image: "/images/data-methodology/missing-zero.png",
    title: "Measured zero",
    description: "A complete eligible sample, found empty.",
    borderClass: "border-[#00C8B8]",
  },
  {
    image: "/images/data-methodology/missing-not-sampled.png",
    title: "Not sampled",
    description: "Outside what was observed.",
    borderClass: "border-[#F2B84B]",
  },
  {
    image: "/images/data-methodology/missing-withheld.png",
    title: "Withheld",
    description: "Held back for rights or privacy.",
    borderClass: "border-[#F2B84B]",
  },
  {
    image: "/images/data-methodology/missing-delayed.png",
    title: "Delayed",
    description: "Expected, but not yet arrived.",
    borderClass: "border-[#8AA6F2]",
  },
  {
    image: "/images/data-methodology/missing-unavailable.png",
    title: "Unavailable",
    description: "No supported method or coverage.",
    borderClass: "border-[#9AA9AB]",
  },
];

/** Section 12 — Missingness key (Five ways a value can be absent) */
export default function MissingnessKey() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Missingness key
            </p>
            <SplitText
              as="h2"
              text="Five ways a value can be absent"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="mt-[15px] max-w-[600px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Each is shown differently. None is shown as a bare zero.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {MISSING_TYPES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 65}>
              <article
                className={`flex h-full min-h-[269px] flex-col overflow-hidden rounded-[24px] border border-t-4 bg-white ${item.borderClass}`}
              >
                <div className="relative aspect-[233/150] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 235px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col px-[18px] pb-6 pt-4">
                  <h3 className="text-[19px] font-bold leading-[24.23px] text-[#07282C]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-6 text-[#4A5F62]">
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
