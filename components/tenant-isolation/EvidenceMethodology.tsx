import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CLAIM_STATES = [
  {
    title: "Proposed",
    subtitle: "Intended design",
    icon: "/images/tenant-isolation/icons/claim-1.svg",
  },
  {
    title: "Pending",
    subtitle: "Tests under way",
    icon: "/images/tenant-isolation/icons/claim-2.svg",
  },
  {
    title: "Verified",
    subtitle: "Dated, scoped proof",
    icon: "/images/tenant-isolation/icons/claim-3.svg",
  },
  {
    title: "Expired",
    subtitle: "Past its review date",
    icon: "/images/tenant-isolation/icons/claim-4.svg",
  },
  {
    title: "Disputed",
    subtitle: "Wording frozen for review",
    icon: "/images/tenant-isolation/icons/claim-5.svg",
  },
  {
    title: "Withdrawn",
    subtitle: "Removed, with a note",
    icon: "/images/tenant-isolation/icons/claim-6.svg",
  },
];

const CARD_META = [
  { label: "SURFACES TESTED", value: "[WEB · API · EXPORT]" },
  { label: "EXCLUDED", value: "[LIST EXCLUDED SURFACES]" },
  { label: "EVIDENCE OWNER", value: "Role only, never a name" },
  { label: "TESTED · EXPIRES", value: "[DATE] · [DATE]" },
];

/** Section 10 — Evidence methodology (What a negative cross-tenant test shows) */
export default function EvidenceMethodology() {
  return (
    <section
      id="evidence-methodology"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="max-w-[940px]">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Evidence methodology
            </p>

            <SplitText
              as="h2"
              lines={["What a negative cross-tenant test", "shows"]}
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 text-[15px] leading-[25px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[17px] min-[1400px]:leading-[28px] min-[1400px]:tracking-[-0.005em]">
              <span className="lg:whitespace-nowrap">
                A verification card states what was tested, by whom, when, and
                which surfaces were left out. It uses
              </span>
              <br className="hidden lg:inline" /> artificial Tenant A and Tenant
              B data and never shows internal IDs.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-[64px] lg:grid-cols-[1fr_420px] xl:grid-cols-[600px_1fr] xl:gap-10 min-[1400px]:grid-cols-[676px_1fr] min-[1400px]:gap-12">
          <Reveal>
            <div className="rounded-[22px] border border-[#E3ECEC] bg-white p-6 shadow-[0_24px_60px_rgba(7,40,44,0.08)] sm:p-[33px]">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-[#E2F7F4]">
                    <Image
                      src="/images/tenant-isolation/icons/verify-shield.svg"
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                      className="size-6"
                    />
                  </span>
                  <div>
                    <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.12em] text-[#51696B]">
                      VERIFICATION CARD · SPECIMEN
                    </p>
                    <h3 className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      Direct-link access across tenants
                    </h3>
                  </div>
                </div>

                <span className="inline-flex h-[30px] items-center gap-1.5 rounded-full bg-[#FFF4D6] px-3 text-[13px] font-bold leading-[17.76px] text-[#7A5A00]">
                  <Image
                    src="/images/tenant-isolation/icons/status-pending.svg"
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                    className="size-3.5"
                  />
                  <span>Pending</span>
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-3 rounded-[14px] bg-[#F4F8F8] p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center rounded-[10px] border border-[#E3ECEC] bg-white px-3.5 py-2 text-[14px] font-bold leading-[19.12px] text-[#0C2E30]">
                    Tenant A member
                  </span>

                  <Image
                    src="/images/tenant-isolation/icons/flow-arrow-1.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] shrink-0"
                  />

                  <span className="text-[14px] leading-[19.12px] text-[#51696B]">
                    requests Tenant B report URL
                  </span>

                  <Image
                    src="/images/tenant-isolation/icons/flow-arrow-2.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] shrink-0"
                  />
                </div>

                <div>
                  <span className="inline-flex items-center rounded-[10px] bg-[#10535A] px-3 py-2 text-[14px] font-bold leading-[19.12px] text-white">
                    Expected: denied, no data
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CARD_META.map((cell) => (
                  <div
                    key={cell.label}
                    className="rounded-[12px] bg-[#F4F8F8] px-4 py-4"
                  >
                    <p className="text-[12px] font-bold leading-[16.39px] text-[#51696B]">
                      {cell.label}
                    </p>
                    <p className="mt-1.5 text-[15px] font-semibold leading-[20.49px] text-[#0C2E30]">
                      {cell.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <h3 className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                Claim status, always in words
              </h3>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CLAIM_STATES.map((state) => (
                  <div
                    key={state.title}
                    className="flex items-center gap-3 rounded-[14px] border border-[#E3ECEC] bg-white px-4 py-3.5"
                  >
                    <Image
                      src={state.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] shrink-0"
                    />
                    <div>
                      <p className="text-[15px] font-bold leading-[20.49px] text-[#0C2E30]">
                        {state.title}
                      </p>
                      <p className="text-[13px] leading-[17.76px] text-[#51696B]">
                        {state.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
