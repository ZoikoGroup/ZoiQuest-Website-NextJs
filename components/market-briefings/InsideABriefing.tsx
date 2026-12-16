import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SCOPE_BULLETS = [
  {
    text: "Exact territory and language",
    icon: "/images/market-briefings/icons/inside-1.svg",
  },
  {
    text: "Versioned category definitions",
    icon: "/images/market-briefings/icons/inside-2.svg",
  },
  {
    text: "Collection, extraction and publish dates kept separate",
    icon: "/images/market-briefings/icons/inside-3.svg",
  },
];

const METADATA = [
  { label: "Territory", value: "[COUNTRY]" },
  { label: "Language", value: "[LANGUAGE]" },
  { label: "Category", value: "[CATEGORY] v[X]" },
  { label: "Window", value: "[START]\u2013[END]" },
  { label: "Source", value: "[SOURCE PRODUCT]" },
  { label: "Retrieved", value: "[DATE, TZ]" },
];

/** Section 07 — Inside a briefing (Scope first, so nothing is overstated) */
export default function InsideABriefing() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[498px_1fr] lg:gap-8 min-[1400px]:grid-cols-[498px_678px] min-[1400px]:justify-between">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Inside a briefing
              </p>

              <SplitText
                as="h2"
                lines={["Scope first, so nothing", "is overstated"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[46px] lg:leading-[52px] min-[1400px]:text-[48px] min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[15px] leading-[24px] tracking-normal text-[#51696B] xl:text-[15.5px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
                <span className="xl:whitespace-nowrap">
                  Every briefing opens with a strip that says exactly where,
                  when
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  and from what source. A briefing about one country never
                </span>
                <br className="hidden xl:inline" /> claims to be global.
              </p>

              <ul className="mt-5 flex flex-col gap-3">
                {SCOPE_BULLETS.map((b) => (
                  <li key={b.text} className="flex items-center gap-3">
                    <Image
                      src={b.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] shrink-0"
                    />
                    <span className="text-[15px] leading-[20.49px] text-[#0C2E30]">
                      {b.text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-7 aspect-[498/280] w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/images/market-briefings/inside-briefing.webp"
                  alt="Market briefing scope strip and provenance review"
                  fill
                  sizes="(min-width: 1400px) 498px, (min-width: 1024px) 498px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <article className="rounded-[22px] border border-[#E3ECEC] bg-white p-6 shadow-[0_24px_60px_rgba(7,40,44,0.08)] sm:p-[33px]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.12em] text-[#51696B]">
                  M01 &middot; BRIEFING LAYOUT
                </p>

                <span className="inline-flex h-[26px] items-center rounded-full bg-[#FCEDE4] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#8A3A12]">
                  SPECIMEN &middot; NO DATA
                </span>
              </div>

              <h3 className="mt-4 text-[22px] font-extrabold leading-[30.05px] text-[#0C2E30]">
                Search interest in [TOPIC], [COUNTRY]
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {METADATA.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[10px] bg-[#F4F8F8] px-3 py-2.5"
                  >
                    <p className="text-[12px] leading-[16.39px] text-[#51696B]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[13px] font-bold leading-[17.76px] text-[#0C2E30]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-l-[3px] border-[#0A6B66] pl-4">
                <span className="inline-flex h-[26px] items-center gap-1.5 rounded-full bg-[#E2F7F4] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#0A6B66]">
                  <Image
                    src="/images/market-briefings/icons/label-observed.svg"
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                    className="size-3.5 shrink-0"
                  />
                  <span>Observed</span>
                </span>
                <p className="mt-1.5 text-[15px] leading-[23.25px] text-[#0C2E30]">
                  [OBSERVATION, ONLY AFTER REVIEW]
                </p>
              </div>

              <div className="mt-4 border-l-[3px] border-[#7A5A00] pl-4">
                <span className="inline-flex h-[26px] items-center gap-1.5 rounded-full bg-[#FFF4D6] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#7A5A00]">
                  <Image
                    src="/images/market-briefings/icons/label-interpretation.svg"
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                    className="size-3.5 shrink-0"
                  />
                  <span>Interpretation</span>
                </span>
                <p className="mt-1.5 text-[15px] leading-[23.25px] text-[#0C2E30]">
                  [POSSIBLE MEANING, WITH OTHER EXPLANATIONS]
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2.5 rounded-[12px] bg-[#FFF4D6] px-3.5 py-3">
                <Image
                  src="/images/market-briefings/icons/warn-amber.svg"
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                  className="size-4 shrink-0"
                />
                <p className="text-[14px] leading-[21px] text-[#5C4300]">
                  An interest index is relative within this chart. It isn&apos;t
                  search volume or market share.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
