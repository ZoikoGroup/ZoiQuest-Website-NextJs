import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/zoikovertex-integration/";
const ICON = "/images/zoikovertex-integration/icons/";

const ZQ_ITEMS = [
  "Observes search and AI visibility",
  "Explains evidence with its limits",
  "Suggests possible next steps",
] as const;

const ZV_ITEMS = [
  "Checks its own permissions",
  "Requires review for high-impact changes",
  "Records what actually happened",
] as const;

export default function TwoProducts() {
  return (
    <section id="two-products" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[820px] text-center">
          <Reveal>
            <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
              / Two products
            </p>
          </Reveal>
          <h2 className={`${H2} mt-3`}>
            <SplitText text="Two products, two sets of responsibilities" />
          </h2>
          <Reveal delay={120}>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#4C6669]">
              They keep separate accounts, terms, permissions and security
              commitments. Access to one never grants access to the other.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mt-14 grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_140px_1fr]">
            <article className="overflow-hidden rounded-[20px] border border-[#DCE8E8] bg-white">
              <div className="relative flex h-[220px] w-full items-center justify-center overflow-hidden bg-[#EEF5F5] p-6">
                <div className="relative h-[160px] w-full max-w-[420px]">
                  <Image
                    src={`${IMG}zoiquest-logo.webp`}
                    alt="ZoiQuest"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="border-t border-[#EDF3F3] p-6 sm:p-7">
                <h3 className="text-[19px] font-bold text-[#0C2E30]">
                  Discovery intelligence
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {ZQ_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Image
                        src={`${ICON}check-zq.svg`}
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] text-[#0C2E30]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <div className="flex flex-col items-center justify-center gap-2.5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#10535A]">
                <Image
                  src={`${ICON}handoff-connector.svg`}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6"
                  aria-hidden="true"
                />
              </div>
              <p className="max-w-[126px] text-xs font-bold leading-[1.4] text-[#10535A]">
                Reviewed handoff, separately authorized
              </p>
            </div>

            <article className="overflow-hidden rounded-[20px] border border-[#DCE8E8] bg-white">
              <div className="relative flex h-[220px] w-full items-center justify-center overflow-hidden bg-white p-6">
                <div className="relative h-[160px] w-full max-w-[420px]">
                  <Image
                    src={`${IMG}zoikovertex-logo.webp`}
                    alt="ZoikoVertex"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="border-t border-[#EDF3F3] p-6 sm:p-7">
                <h3 className="text-[19px] font-bold text-[#0C2E30]">
                  Governed execution
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {ZV_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Image
                        src={`${ICON}check-zv.svg`}
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] text-[#0C2E30]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
