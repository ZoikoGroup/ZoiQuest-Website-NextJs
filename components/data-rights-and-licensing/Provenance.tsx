import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 07 — Source provenance (Knowing where data came from isn't a licence) */
export default function Provenance() {
  return (
    <section className="w-full bg-white py-0">
      <div className={CONTAINER}>
        <div className="rounded-[28px] bg-[#F4F8F8] p-6 sm:p-10 lg:px-[56px] lg:py-[80px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_430px] lg:gap-10 min-[1400px]:grid-cols-[576px_496px] min-[1400px]:justify-between">
            <Reveal>
              <div className="flex flex-col">
                <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                  / Source provenance
                </p>

                <SplitText
                  as="h2"
                  lines={["Knowing where data came", "from isn't a licence"]}
                  className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
                />

                <p className="mt-4 text-[12.5px] leading-[22px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15px] min-[1400px]:leading-[26.5px] min-[1400px]:tracking-[-0.01em]">
                  <span className="xl:whitespace-nowrap">
                    Provenance traces data from its source to a grant to a use.
                    It&apos;s evidence
                  </span>
                  <br className="hidden xl:inline" />{" "}
                  <span className="xl:whitespace-nowrap">
                    about the data, not permission to use it, and the rules for
                    one source can
                  </span>
                  <br className="hidden xl:inline" /> differ from another&apos;s.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="relative aspect-[496/310] w-full overflow-hidden rounded-[20px]">
                <Image
                  src="/images/data-rights-and-licensing/provenance.png"
                  alt="Tracing source provenance through verified license terms"
                  fill
                  sizes="(min-width: 1400px) 496px, (min-width: 1024px) 430px, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="mt-10 grid grid-cols-1 items-center gap-4 lg:mt-[56px] lg:grid-cols-[1fr_24px_1fr_24px_1fr] lg:gap-3">
              <div className="flex min-h-[125px] flex-col justify-center rounded-[18px] border border-[#E3ECEC] bg-white p-5 min-[1400px]:p-[23px]">
                <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.1em] text-[#51696B]">
                  SOURCE
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <Image
                    src="/images/data-rights-and-licensing/icons/prov-1.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] shrink-0"
                  />
                  <h3 className="text-[16px] font-bold leading-[21.86px] text-[#0C2E30]">
                    Publisher or provider
                  </h3>
                </div>
                <p className="mt-1.5 text-[14px] leading-[21px] text-[#51696B]">
                  Who supplied it, and when.
                </p>
              </div>

              <div className="hidden justify-center lg:flex">
                <Image
                  src="/images/data-rights-and-licensing/icons/prov-arrow-1.svg"
                  alt=""
                  width={24}
                  height={24}
                  unoptimized
                  className="size-6"
                />
              </div>

              <div className="flex min-h-[125px] flex-col justify-center rounded-[18px] border border-[#E3ECEC] bg-white p-5 min-[1400px]:p-[23px]">
                <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.1em] text-[#51696B]">
                  GRANT
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <Image
                    src="/images/data-rights-and-licensing/icons/prov-2.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] shrink-0"
                  />
                  <h3 className="text-[16px] font-bold leading-[21.86px] text-[#0C2E30]">
                    Verified terms
                  </h3>
                </div>
                <p className="mt-1.5 text-[14px] leading-[21px] text-[#51696B]">
                  What it allows, where, until when.
                </p>
              </div>

              <div className="hidden justify-center lg:flex">
                <Image
                  src="/images/data-rights-and-licensing/icons/prov-arrow-2.svg"
                  alt=""
                  width={24}
                  height={24}
                  unoptimized
                  className="size-6"
                />
              </div>

              <div className="flex min-h-[125px] flex-col justify-center rounded-[18px] bg-[#10535A] p-5 text-white min-[1400px]:p-[23px]">
                <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.1em] text-[#B7E4DF]">
                  USE
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  <Image
                    src="/images/data-rights-and-licensing/icons/prov-3.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] shrink-0"
                  />
                  <h3 className="text-[16px] font-bold leading-[21.86px] text-white">
                    Requested purpose
                  </h3>
                </div>
                <p className="mt-1.5 text-[14px] leading-[21px] text-[#D2E6E6]">
                  Checked against the grant every time.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
