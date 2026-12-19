import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/methodology-notes/";
const ICON = "/images/methodology-notes/icons/";

const FAMILIES = [
  {
    title: "Search metrics",
    image: "family-search.webp",
    icon: "family-search.svg",
    methods: [
      { code: "M01", label: "Search Console performance definitions" },
      { code: "M02", label: "Query coverage" },
      { code: "M03", label: "Landing-page cohorts" },
      { code: "M04", label: "Structured-data eligibility" },
      { code: "M08", label: "Crawler access checks" },
      { code: "M09", label: "Indexing diagnostics" },
    ],
  },
  {
    title: "AI answers & referrals",
    image: "family-ai.webp",
    icon: "family-ai.svg",
    methods: [
      { code: "M05", label: "AI answer mentions" },
      { code: "M06", label: "AI answer citations" },
      { code: "M07", label: "Referral sources" },
    ],
  },
  {
    title: "Markets & change",
    image: "family-markets.webp",
    icon: "family-markets.svg",
    methods: [
      { code: "M10", label: "Normalized search-interest series" },
      { code: "M11", label: "Territory and category cohorts" },
      { code: "M12", label: "Before-and-after content changes" },
    ],
  },
  {
    title: "Data quality",
    image: "family-quality.webp",
    icon: "family-quality.svg",
    methods: [
      { code: "M13", label: "Cross-platform comparability" },
      { code: "M14", label: "Completeness and missing data" },
      { code: "M15", label: "Uncertainty and sensitivity" },
      { code: "M16", label: "Reproducibility across studies" },
    ],
  },
] as const;

export default function MethodFamilies() {
  return (
    <section id="method-families" className="w-full bg-[#F4F8F8] py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_480px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Method families
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Sixteen method families" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#4C6669]">
              How we&apos;d approach each kind of research. These are
              structures, not studies. No data has been collected for any of
              them.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FAMILIES.map((family, idx) => (
            <Reveal key={family.title} delay={idx * 80}>
              <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white">
                <div className="relative h-[260px] w-full overflow-hidden">
                  <Image
                    src={`${IMG}${family.image}`}
                    alt={family.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E2F7F4]">
                      <Image
                        src={`${ICON}${family.icon}`}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-[22px] font-bold text-[#0C2E30]">
                      {family.title}
                    </h3>
                  </div>

                  <ul className="mt-5 divide-y divide-[#EDF3F3]">
                    {family.methods.map((method) => (
                      <li
                        key={method.code}
                        className="flex items-center justify-between gap-3 py-3 text-sm"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-[#0A6B66]">
                            {method.code}
                          </span>
                          <span className="font-medium text-[#0C2E30]">
                            {method.label}
                          </span>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#EEF3F3] px-2.5 py-0.5 text-xs font-semibold text-[#51696B]">
                          Proposed
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
