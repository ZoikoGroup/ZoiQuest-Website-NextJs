import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const RELATED = [
  {
    image: "/images/explain-visibility-changes/related-compare-countries.png",
    title: "Compare countries",
    text: "See how evidence differs across markets.",
    href: "/international-local-seo-v2",
  },
  {
    image: "/images/explain-visibility-changes/related-audience-demand.png",
    title: "Audience demand",
    text: (
      <>
        Understand what people ask for, before you
        <br className="hidden sm:inline" /> explain a shift.
      </>
    ),
    href: "/prompt-research",
  },
];

/** Section 14 — RELATED (Keep the picture whole) */
export default function RelatedUseCases() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-[14.99px]">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Related use cases
            </p>
            <SplitText
              as="h2"
              text="Keep the picture whole"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          {RELATED.map((item, i) => (
            <Reveal key={item.title} delay={i * 80} className="h-full">
              <Link
                href={item.href}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(7,40,44,0.22)] sm:min-h-[218px] sm:flex-row"
              >
                <div
                  className="relative h-[200px] w-full shrink-0 overflow-hidden sm:h-auto sm:w-[240px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, #0F5058 0%, #07282C 100%)",
                  }}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-6 text-[#4A5F62]">
                      {item.text}
                    </p>
                  </div>

                  <div className="pt-8">
                    <span className="inline-flex items-center gap-2 text-[16px] font-semibold leading-[19.2px] text-[#10535A]">
                      <span>Open</span>
                      <Image
                        src="/images/explain-visibility-changes/icons/arrow-teal.svg"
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
