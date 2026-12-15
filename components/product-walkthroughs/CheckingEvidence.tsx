import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/product-walkthroughs/";
const ICON = "/images/product-walkthroughs/icons/";

const HIGHLIGHTS = [
  {
    icon: "check-verified.svg",
    text: '"Verified" needs real, traceable evidence',
  },
  {
    icon: "check-old.svg",
    text: "Old observations are flagged, not hidden",
  },
  {
    icon: "check-limits.svg",
    text: "Limits are stated next to the data",
  },
] as const;

const ROWS = [
  {
    label: "Source",
    value: "example-outdoors.test/reviews",
    tone: "default",
  },
  {
    label: "Verification",
    value: "Not verified",
    tone: "amber",
  },
  {
    label: "Freshness",
    value: "Collected [DATE] · window 30 days",
    tone: "default",
  },
  {
    label: "Limitations",
    value: "Single locale; one provider",
    tone: "default",
  },
  {
    label: "Reviewer decision",
    value: "Use with caution",
    tone: "rust",
  },
] as const;

export default function CheckingEvidence() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[minmax(0,518px)_1fr] xl:gap-16">
          <div>
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Checking evidence
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Is this observation fit to use?"
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-[17px] leading-[1.65] text-[#51696B]">
                W04 shows how to judge an observation in five checks: where it
                came from, whether it&apos;s verified, how fresh it is, its
                limits and the reviewer&apos;s call.
              </p>
            </Reveal>

            <ul className="mt-6 space-y-3 pt-2">
              {HIGHLIGHTS.map((item, i) => (
                <Reveal key={item.text} delay={0.05 * i}>
                  <li className="flex items-center gap-3 text-[15px] text-[#0C2E30]">
                    <Image
                      src={`${ICON}${item.icon}`}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.text}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.14}>
            <div className="space-y-5">
              <div className="relative h-[282px] w-full overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-[#F4F8F8]">
                <Image
                  src={`${IMG}checking-evidence.webp`}
                  alt="Checking observation provenance and freshness in a review panel"
                  fill
                  sizes="(max-width: 1280px) 100vw, 658px"
                  className="object-cover"
                />
              </div>

              <article className="rounded-[22px] border border-[#E3ECEC] bg-white px-7 py-6 shadow-[0_24px_60px_rgba(7,40,44,0.08)]">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
                  <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#51696B]">
                    W04 · PROVENANCE PANEL · SPECIMEN
                  </span>
                  <span className="rounded-full bg-[#FCEDE4] px-2.5 py-1 text-[12px] font-bold text-[#8A3A12]">
                    FICTIONAL
                  </span>
                </div>

                <div className="divide-y divide-[#E3ECEC] border-t border-[#E3ECEC]">
                  {ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-wrap items-center gap-3.5 py-3"
                    >
                      <span className="w-[150px] shrink-0 text-[14px] text-[#51696B]">
                        {row.label}
                      </span>
                      <span
                        className={`text-[14px] font-bold ${
                          row.tone === "amber"
                            ? "text-[#7A5A00]"
                            : row.tone === "rust"
                              ? "text-[#8A3A12]"
                              : "text-[#0C2E30]"
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
