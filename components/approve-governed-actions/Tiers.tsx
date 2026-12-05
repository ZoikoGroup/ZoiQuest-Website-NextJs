import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TIERS = [
  {
    badge: "A0",
    title: "Informational",
    description:
      "Explain a recommendation or read-only evidence, and allow review of sources.",
    neverAssume: (
      <>
        That “viewed” means
        <br className="hidden min-[1400px]:inline" /> approved.
      </>
    ),
    cardClass: "lg:min-h-[380px] border-[#DCE8E8] bg-white",
    badgeClass: "bg-[#E0F4F1] text-[#10535A]",
    calloutClass: "min-[1400px]:h-[88px]",
  },
  {
    badge: "A1",
    title: "Internal draft",
    description:
      "Possibly create or edit a draft inside a permitted workspace, after authorization.",
    neverAssume: (
      <>
        That a draft is always low-risk
        <br className="hidden min-[1400px]:inline" /> or reversible.
      </>
    ),
    cardClass: "lg:min-h-[430px] border-[#DCE8E8] bg-white",
    badgeClass: "bg-[#E0F4F1] text-[#10535A]",
    calloutClass: "min-[1400px]:h-[88px]",
  },
  {
    badge: "A2",
    title: "External or material",
    description:
      "Needs an explicit request, policy check, independent human decision and a recheck at the point of use.",
    neverAssume: (
      <>
        That “approved” means
        <br className="hidden min-[1400px]:inline" /> deployed or accepted by
        the
        <br className="hidden min-[1400px]:inline" /> destination.
      </>
    ),
    cardClass:
      "lg:min-h-[480px] border-[#10535A] bg-white shadow-[0_24px_50px_0_rgba(7,40,44,0.10)]",
    badgeClass: "bg-[#10535A] text-white",
    calloutClass: "min-[1400px]:h-[111px]",
  },
  {
    badge: "Blocked",
    title: "Unknown or prohibited",
    description:
      "Blocked if unclassified, rights-unclear, tenant-mismatched or jurisdiction-restricted.",
    neverAssume: (
      <>
        That AI confidence can override
        <br className="hidden min-[1400px]:inline" /> policy.
      </>
    ),
    cardClass:
      "lg:min-h-[480px] border-dashed border-[#E0AEB2] bg-[#FBF2F2]",
    badgeClass: "bg-[#A33A42] text-white",
    calloutClass: "min-[1400px]:h-[88px]",
  },
];

/** Section 03 — TIERS (The higher the stakes, the more gates) */
export default function Tiers() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[15px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / What needs review
              </p>
              <SplitText
                as="h2"
                lines={["The higher the stakes, the", "more gates"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Illustrative tiers, subject to signed policy. If an action can’t
                be
                <br className="hidden min-[1400px]:inline" /> classified, it is
                blocked.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {TIERS.map((tier, idx) => (
            <Reveal key={tier.badge} delay={idx * 75} className="w-full">
              <article
                className={`flex flex-col items-center rounded-[22px] border px-[22px] pb-7 pt-[27px] ${tier.cardClass}`}
              >
                <span
                  className={`inline-flex h-[29px] items-center self-start rounded-[8px] px-3 text-[13px] font-extrabold leading-[16.57px] ${tier.badgeClass}`}
                >
                  {tier.badge}
                </span>

                <h3 className="mt-3.5 text-center text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                  {tier.title}
                </h3>

                <p className="mt-3.5 w-full text-[15px] leading-6 text-[#4A5F62]">
                  {tier.description}
                </p>

                <div
                  className={`mt-auto w-full pt-8 ${tier.calloutClass ? "" : ""}`}
                >
                  <div
                    className={`flex flex-col justify-center rounded-[12px] bg-[#FFF6E0] px-3.5 py-3 ${tier.calloutClass}`}
                  >
                    <p className="text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-[#8F6209]">
                      Never assume
                    </p>
                    <p className="mt-1 text-[15px] leading-[22.5px] text-[#07282C]">
                      {tier.neverAssume}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
