import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/contact-support/icons/";

const RULES = [
  {
    icon: "verify-no-password.svg",
    text: "We never ask for your password or one-time code.",
  },
  {
    icon: "verify-no-card.svg",
    text: "We never ask for full card or bank numbers.",
  },
  {
    icon: "verify-report.svg",
    text: "Got a message you didn't expect? Don't reply. Report it.",
  },
] as const;

export default function RecogniseUs() {
  return (
    <section className="w-full bg-white pt-8">
      <div className={`${CONTAINER} space-y-6`}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 rounded-[24px] bg-[#F4F8F8] p-7 sm:p-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-10">
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src={`${ICON}shield-verify.svg`}
                  alt=""
                  width={26}
                  height={26}
                  className="h-[26px] w-[26px] shrink-0"
                  aria-hidden="true"
                />
                <h2 className="text-[22px] font-extrabold leading-[1.2] text-[#0C2E30] sm:text-[24px]">
                  How to know it&apos;s really us
                </h2>
              </div>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#51696B]">
                Scammers copy support pages. Real ZoiQuest support only ever
                reaches you from [OFFICIAL DOMAIN].
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {RULES.map((rule) => (
                <div
                  key={rule.text}
                  className="flex items-start gap-2.5 rounded-[14px] border border-[#E3ECEC] bg-white p-[17px]"
                >
                  <Image
                    src={`${ICON}${rule.icon}`}
                    alt=""
                    width={18}
                    height={18}
                    className="mt-0.5 h-[18px] w-[18px] shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-[14px] leading-[1.5] text-[#0C2E30]">
                    {rule.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] border border-[#F2C9B5] bg-[#FCEDE4] px-7 py-7 sm:px-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5 sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-white">
                <Image
                  src={`${ICON}security-alert.svg`}
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="text-[20px] font-extrabold leading-[1.25] text-[#5C2408] sm:text-[22px]">
                  Security problem? Don&apos;t wait in the general queue.
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-[#7A3A1A]">
                  Suspected break-ins, exposed keys or suspicious messages go
                  straight to the security team.
                </p>
              </div>
            </div>

            <Link
              href="#channels"
              className="inline-flex h-[52px] shrink-0 items-center gap-2.5 rounded-full bg-[#8A3A12] px-6 text-[16px] font-bold text-white transition-colors hover:bg-[#702E0D]"
            >
              <span>Report a security issue</span>
              <Image
                src={`${ICON}arrow-white.svg`}
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
