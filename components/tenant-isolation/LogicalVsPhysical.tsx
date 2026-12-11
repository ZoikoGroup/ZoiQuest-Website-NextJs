import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 04 — Logical vs physical (Isolation is about rights, not server placement) */
export default function LogicalVsPhysical() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Logical vs physical
            </p>

            <SplitText
              as="h2"
              lines={["Isolation is about rights, not server", "placement"]}
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[680px] text-[17px] leading-[28px] text-[#51696B]">
              Shared infrastructure can still keep tenant resources logically
              separate, as long as
              <br className="hidden md:inline" /> every access path enforces the
              policy. ZoiQuest&apos;s actual deployment model hasn&apos;t
              <br className="hidden md:inline" /> been confirmed yet.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 overflow-x-auto rounded-[20px] border border-[#E3ECEC] bg-white lg:mt-[64px]">
            <table className="w-full min-w-[920px] border-collapse text-left lg:min-w-0">
              <thead>
                <tr>
                  <th className="border-b border-[#E3ECEC] bg-[#F4F8F8] px-4 py-4 text-[13px] font-bold leading-[20px] text-[#51696B] xl:w-[190px] min-[1400px]:w-[272px] min-[1400px]:px-6 min-[1400px]:py-5 min-[1400px]:text-[14px] min-[1400px]:leading-[21.7px]">
                    Pattern
                  </th>
                  <th className="border-b border-l border-[#E3ECEC] bg-[#F4F8F8] px-4 py-4 text-[15px] font-bold leading-[22px] text-[#0C2E30] min-[1400px]:w-[322px] min-[1400px]:px-6 min-[1400px]:py-5 min-[1400px]:text-[17px] min-[1400px]:leading-[26.35px]">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/images/tenant-isolation/icons/col-shared.svg"
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="size-5 shrink-0"
                      />
                      <span>Shared physical server</span>
                    </div>
                  </th>
                  <th className="border-b border-[#10535A] bg-[#10535A] px-4 py-4 text-[15px] font-bold leading-[22px] text-white min-[1400px]:w-[322px] min-[1400px]:px-6 min-[1400px]:py-5 min-[1400px]:text-[17px] min-[1400px]:leading-[26.35px]">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/images/tenant-isolation/icons/col-logical.svg"
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="size-5 shrink-0"
                      />
                      <span>Logical isolation</span>
                    </div>
                  </th>
                  <th className="border-b border-l border-[#E3ECEC] bg-[#F4F8F8] px-4 py-4 text-[15px] font-bold leading-[22px] text-[#0C2E30] min-[1400px]:w-[322px] min-[1400px]:px-6 min-[1400px]:py-5 min-[1400px]:text-[17px] min-[1400px]:leading-[26.35px]">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/images/tenant-isolation/icons/col-dedicated.svg"
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="size-5 shrink-0"
                      />
                      <span>Dedicated infrastructure</span>
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody className="text-[12.5px] leading-[20px] tracking-[-0.012em] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px] min-[1400px]:tracking-normal">
                <tr>
                  <th className="border-b border-[#E3ECEC] px-4 py-4 font-bold text-[#0C2E30] min-[1400px]:px-6 min-[1400px]:py-5">
                    What it means
                  </th>
                  <td className="border-b border-l border-[#E3ECEC] px-4 py-4 text-[#51696B] min-[1400px]:px-6 min-[1400px]:py-5">
                    Many tenants run on the same
                    <br className="hidden xl:inline" /> hardware.
                  </td>
                  <td className="border-b border-[#E3ECEC] bg-[#F2FBFA] px-4 py-4 text-[#0C2E30] min-[1400px]:px-6 min-[1400px]:py-5">
                    Identity and authorization separate
                    <br className="hidden xl:inline" /> each tenant&apos;s access
                    on every request.
                  </td>
                  <td className="border-b border-l border-[#E3ECEC] px-4 py-4 text-[#51696B] min-[1400px]:px-6 min-[1400px]:py-5">
                    Separate physical or logical resources
                    <br className="hidden xl:inline" /> set aside for one tenant.
                  </td>
                </tr>

                <tr>
                  <th className="border-b border-[#E3ECEC] px-4 py-4 font-bold text-[#0C2E30] min-[1400px]:px-6 min-[1400px]:py-5">
                    What it doesn&apos;t mean
                  </th>
                  <td className="border-b border-l border-[#E3ECEC] px-4 py-4 text-[#51696B] min-[1400px]:px-6 min-[1400px]:py-5">
                    That tenants can see each other&apos;s data.
                  </td>
                  <td className="border-b border-[#E3ECEC] bg-[#F2FBFA] px-4 py-4 text-[#0C2E30] min-[1400px]:px-6 min-[1400px]:py-5">
                    That hardware is dedicated, or that no
                    <br className="hidden xl:inline" /> one can ever cross a
                    boundary.
                  </td>
                  <td className="border-b border-l border-[#E3ECEC] px-4 py-4 text-[#51696B] min-[1400px]:px-6 min-[1400px]:py-5">
                    That authorization checks become
                    <br className="hidden xl:inline" /> unnecessary.
                  </td>
                </tr>

                <tr>
                  <th className="px-4 py-4 font-bold text-[#0C2E30] min-[1400px]:px-6 min-[1400px]:py-[18px]">
                    Status for ZoiQuest
                  </th>
                  <td className="border-l border-[#E3ECEC] px-4 py-4 min-[1400px]:px-6 min-[1400px]:py-[18px]">
                    <span className="inline-flex rounded-full bg-[#F4F8F8] px-3 py-1 text-[13px] font-bold leading-[20.15px] text-[#51696B]">
                      To be confirmed
                    </span>
                  </td>
                  <td className="bg-[#F2FBFA] px-4 py-4 min-[1400px]:px-6 min-[1400px]:py-[18px]">
                    <span className="inline-flex rounded-full bg-[#FFF4D6] px-3 py-1 text-[13px] font-bold leading-[20.15px] text-[#7A5A00]">
                      Proposed design
                    </span>
                  </td>
                  <td className="border-l border-[#E3ECEC] px-4 py-4 min-[1400px]:px-6 min-[1400px]:py-[18px]">
                    <span className="inline-flex rounded-full bg-[#F4F8F8] px-3 py-1 text-[13px] font-bold leading-[20.15px] text-[#51696B]">
                      Not offered or claimed
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
