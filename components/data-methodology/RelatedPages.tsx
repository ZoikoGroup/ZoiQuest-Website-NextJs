import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PAGES = [
  {
    image: "/images/data-methodology/related-coverage.png",
    title: "Coverage & Freshness",
    description:
      "Which markets and sources are supported, and how fresh they are.",
    href: "/#coverage-freshness",
  },
  {
    image: "/images/data-methodology/related-provenance.png",
    title: "Source Provenance",
    description: "Where evidence comes from, and under what terms.",
    href: "/#source-provenance",
  },
  {
    image: "/images/data-methodology/related-quality.png",
    title: "Quality & Limitations",
    description: "Known restrictions and quality checks.",
    href: "/#quality-limitations",
  },
];

/** Section 18 — Related Data Confidence pages (Go deeper) */
export default function RelatedPages() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-[15px]">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Related Data Confidence pages
            </p>
            <SplitText
              as="h2"
              text="Go deeper"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[760px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Each link appears only once the page is published.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-3">
          {PAGES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 75}>
              <Link
                href={item.href}
                className="group flex h-full min-h-[418px] flex-col overflow-hidden rounded-[28px] border border-[#DCE8E8] bg-white transition-shadow hover:shadow-[0_18px_40px_0_rgba(7,40,44,0.08)]"
              >
                <div className="relative aspect-[398/220] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 400px, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-[26px]">
                  <span className="inline-flex h-[22px] w-fit items-center rounded-full bg-[#FBF3DF] px-2.5 text-[11px] font-bold uppercase leading-[14.02px] tracking-[0.08em] text-[#8A5A00]">
                    Shown when published
                  </span>

                  <h3 className="mt-2.5 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[15px] leading-6 text-[#4A5F62]">
                    {item.description}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-2 pt-3 text-[16px] font-semibold leading-[19.2px] text-[#10535A]">
                    <span>Open</span>
                    <Image
                      src="/images/data-methodology/icons/arrow-teal.svg"
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
