import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 06 — Boundary model (Public references, private overlays, separate execution) */
export default function BoundaryModel() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[440px_1fr] xl:grid-cols-[460px_1fr] xl:gap-12 min-[1400px]:grid-cols-[558px_1fr] min-[1400px]:gap-[64px]">
          <Reveal>
            <div className="relative min-h-[460px] overflow-hidden rounded-[20px] lg:min-h-[698px]">
              <Image
                src="/images/tenant-isolation/boundary-model.png"
                alt="Boundary model"
                fill
                sizes="(min-width: 1400px) 558px, (min-width: 1024px) 460px, 100vw"
                className="object-cover"
              />

              <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-[14px] bg-white px-4 py-4 shadow-[0_12px_40px_rgba(7,40,44,0.12)] min-[1400px]:inset-x-6 min-[1400px]:bottom-6 min-[1400px]:px-[18px]">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E2F7F4]">
                  <Image
                    src="/images/tenant-isolation/icons/handoff-badge.svg"
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                    className="size-5"
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-bold leading-[20.49px] text-[#0C2E30]">
                    Every handoff needs its own grant
                  </p>
                  <p className="text-[11.5px] leading-[16.5px] tracking-[-0.015em] text-[#51696B] sm:whitespace-nowrap min-[1400px]:text-[13px] min-[1400px]:leading-[17.76px] min-[1400px]:tracking-normal">
                    No shared tenant, role, token or data grant is assumed
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Boundary model
              </p>

              <SplitText
                as="h2"
                lines={[
                  "Public references, private",
                  "overlays, separate",
                  "execution",
                ]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
              />

              <div className="mt-8 flex flex-col gap-4">
                <div className="flex items-start gap-4 rounded-[16px] border border-[#E3ECEC] bg-white p-5 min-[1400px]:p-[23px]">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#E2F7F4]">
                    <Image
                      src="/images/tenant-isolation/icons/domain-1.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>
                  <div>
                    <h3 className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      Shared public reference
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[21.5px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px] min-[1400px]:tracking-normal">
                      Designated non-customer content that can be reused across
                      permitted
                      <br className="hidden xl:inline" /> contexts. It never
                      contains customer names, private prompts or private
                      <br className="hidden xl:inline" /> outputs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-[16px] border border-[#E3ECEC] bg-white p-5 min-[1400px]:p-[23px]">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#E2F7F4]">
                    <Image
                      src="/images/tenant-isolation/icons/domain-2.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>
                  <div>
                    <h3 className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      Private tenant overlay
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[21.5px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px] min-[1400px]:tracking-normal">
                      Tenant-linked data, analyses, connected sources, exports
                      and
                      <br className="hidden xl:inline" /> evaluations. Kept apart
                      from the public index and from other tenants&apos;
                      <br className="hidden xl:inline" /> views, embeddings
                      included.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-[16px] bg-[#10535A] p-5 min-[1400px]:p-[23px]">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-white/[0.12]">
                    <Image
                      src="/images/tenant-isolation/icons/domain-3.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>
                  <div>
                    <h3 className="text-[19px] font-bold leading-[25.95px] text-white">
                      ZoikoVertex execution
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[21.5px] tracking-[-0.01em] text-[#D2E6E6] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px] min-[1400px]:tracking-normal">
                      Requested through a separate product identity and grant.
                      Tokens,
                      <br className="hidden xl:inline" /> authorization and
                      billing entitlements are never inherited.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
