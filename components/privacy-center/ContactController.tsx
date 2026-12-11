import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

const CONTACT_CARDS = [
  {
    label: "LEGAL ENTITY",
    value: "[VERIFIED ENTITY]",
    icon: "/images/privacy-center/icons/contact-1.svg",
  },
  {
    label: "POSTAL ADDRESS",
    value: "[ADDRESS]",
    icon: "/images/privacy-center/icons/contact-2.svg",
  },
  {
    label: "PRIVACY CONTACT",
    value: "[MONITORED CHANNEL]",
    icon: "/images/privacy-center/icons/contact-3.svg",
  },
  {
    label: "DATA PROTECTION OFFICER",
    value: "If applicable",
    icon: "/images/privacy-center/icons/contact-4.svg",
  },
];

/** Section 11 — Contact & responsible entity (Who to contact about personal data) */
export default function ContactController() {
  return (
    <section
      id="contact-controller"
      className="w-full scroll-mt-24 bg-white px-3 py-12"
    >
      <div className="relative mx-auto max-w-[1416px] overflow-hidden rounded-[32px] bg-[#07353C] lg:min-h-[596px] lg:rounded-[48px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0A3D44]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#07282C]/[0.88]"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-12 px-6 py-16 sm:px-12 lg:grid-cols-[1fr_500px] lg:gap-8 lg:px-[56px] lg:py-[96px] min-[1400px]:grid-cols-[584px_564px] min-[1400px]:justify-between min-[1400px]:px-[100px] min-[1400px]:py-[112px]">
          <Reveal>
            <div className="flex flex-col items-start">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / Contact &amp; responsible entity
              </p>

              <SplitText
                as="h2"
                lines={["Who to contact about", "personal data"]}
                className="mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl sm:leading-[53.76px]"
              />

              <p className="mt-4 max-w-[584px] text-[14px] leading-[24px] tracking-[-0.015em] text-[#C9DADB] min-[1400px]:text-[16px] min-[1400px]:leading-[28px] min-[1400px]:tracking-[-0.01em]">
                <span className="lg:whitespace-nowrap">
                  Use our privacy contact for requests or questions. The
                  responsible legal
                </span>
                <br className="hidden lg:inline" />{" "}
                <span className="lg:whitespace-nowrap">
                  entity, address and support details appear here once
                  they&apos;re verified and
                </span>
                <br className="hidden lg:inline" /> approved.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="#request-form"
                  className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
                >
                  <span>Make a privacy request</span>
                  <Image
                    src="/images/privacy-center/icons/arrow-dark.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px]"
                  />
                </Link>

                <Link
                  href="#notice-directory"
                  className="inline-flex h-[54px] items-center rounded-full border border-white/35 bg-white/[0.06] px-[27px] text-[16px] font-bold leading-[21.86px] text-white transition-colors hover:bg-white/15"
                >
                  <span>Read notices</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CONTACT_CARDS.map((card) => (
                <div
                  key={card.label}
                  className="flex flex-col rounded-[16px] border border-white/[0.18] bg-white/[0.06] p-[21px]"
                >
                  <Image
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                    className="size-5"
                  />
                  <p className="mt-2.5 text-[12px] font-bold leading-[17.76px] text-[#9DBDBE] min-[1400px]:text-[13px]">
                    {card.label}
                  </p>
                  <p className="mt-1.5 text-[14.5px] font-bold leading-[20.49px] text-white min-[1400px]:text-[15px]">
                    {card.value}
                  </p>
                </div>
              ))}

              <div className="flex items-start gap-3 rounded-[16px] border border-white/[0.18] bg-white/[0.06] p-[21px] sm:col-span-2">
                <Image
                  src="/images/privacy-center/icons/contact-5.svg"
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                  className="mt-0.5 size-5 shrink-0"
                />
                <div>
                  <p className="text-[15px] font-bold leading-[20.49px] text-white">
                    Third parties &amp; subprocessors
                  </p>
                  <p className="mt-1 text-[11.5px] leading-[19px] tracking-[-0.015em] text-[#C9DADB] min-[1400px]:text-[13.5px] min-[1400px]:leading-[21.7px] min-[1400px]:tracking-[-0.01em]">
                    <span className="lg:whitespace-nowrap">
                      Recipient categories and the subprocessor list are
                      published only once
                    </span>
                    <br className="hidden lg:inline" /> legally approved.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
