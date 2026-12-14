import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const RELATED = [
  {
    image: "/images/compare-countries/related-competitors.png",
    title: "Compare competitors",
    text: "Other use cases for measuring and reporting.",
    href: "/competitor-benchmarking",
  },
  {
    image: "/images/compare-countries/related-reports.png",
    title: "Report results",
    text: "Turn evidence into a stakeholder-safe report.",
    href: "/reports-governed-workflows",
  },
  {
    image: "/images/compare-countries/related-coverage.png",
    title: "Coverage & freshness",
    text: "Where eligible observations exist.",
    href: "#coverage-grid",
  },
];

/** Section 13 — RELATED (Keep exploring) */
export default function RelatedResearch() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-[14.99px]">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Related research
            </p>
            <SplitText
              as="h2"
              text="Keep exploring"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-16">
          {RELATED.map((item, i) => (
            <Reveal key={item.title} delay={i * 75} className="h-full">
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-[24px] border border-[#DCE8E8] bg-white p-[17px] transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(7,40,44,0.22)]"
              >
                <div
                  className="relative h-[180px] w-full overflow-hidden rounded-[16px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(150deg, #0F5058 0%, #07282C 100%)",
                  }}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 363px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between px-3 pb-3 pt-3">
                  <div>
                    <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                      {item.title}
                    </h3>
                    <p className="mt-[11px] text-[15px] leading-6 text-[#4A5F62]">
                      {item.text}
                    </p>
                  </div>

                  <div className="pt-3">
                    <span className="inline-flex items-center gap-2 text-[16px] font-semibold leading-[19.2px] text-[#10535A]">
                      <span>Open</span>
                      <Image
                        src="/images/compare-countries/icons/arrow-teal.svg"
                        alt=""
                        width={18}
                        height={18}
                        unoptimized
                        className="size-[18px] transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
