import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/contact-support/icons/";

const HIGHLIGHTS = [
  {
    icon: "check-fields.svg",
    text: "Only the fields your issue needs",
  },
  {
    icon: "check-privacy.svg",
    text: "A privacy notice before you send",
  },
  {
    icon: "check-scan.svg",
    text: "No attachments until scanning is in place",
  },
] as const;

export default function RequestFormSpecimen() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[minmax(0,518px)_1fr] xl:gap-16">
          <div>
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Step 3 · The request
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="We'll ask for as little as possible"
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-[17px] leading-[1.65] text-[#51696B]">
                When the request form launches, it will ask only what&apos;s
                needed for your issue, explain why and say how long it&apos;s
                kept.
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
            <div className="rounded-[22px] border border-[#E3ECEC] bg-white p-6 shadow-[0_24px_60px_rgba(7,40,44,0.08)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#51696B]">
                  REQUEST FORM · PREVIEW
                </span>
                <span className="rounded-full bg-[#EEF3F3] px-2.5 py-1 text-[12px] font-bold text-[#51696B]">
                  Not yet available
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-[14px] font-bold text-[#0C2E30]">
                    Issue type
                  </label>
                  <div className="flex h-12 items-center rounded-[12px] border border-[#C9D9D9] bg-[#EEF3F3]/70 px-4 text-[15px] text-[#51696B]">
                    Bug or broken feature
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[14px] font-bold text-[#0C2E30]">
                    What happened?
                  </label>
                  <div className="min-h-[92px] rounded-[12px] border border-[#C9D9D9] bg-[#F4F8F8] px-4 py-3 text-[15px] text-[#7F9496]">
                    Describe the symptom. No passwords, keys or customer data.
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[14px] font-bold text-[#0C2E30]">
                      Product version
                    </label>
                    <div className="flex h-[50px] items-center rounded-[12px] border border-[#C9D9D9] bg-[#F4F8F8] px-4 text-[15px] text-[#7F9496]">
                      [X.Y]
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[14px] font-bold text-[#0C2E30]">
                      Error wording (optional)
                    </label>
                    <div className="flex h-[50px] items-center rounded-[12px] border border-[#C9D9D9] bg-[#F4F8F8] px-4 text-[15px] text-[#7F9496]">
                      e.g. Export failed
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-[12px] bg-[#F4F8F8] p-3.5">
                  <Image
                    src={`${ICON}privacy-lock.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-[13px] leading-[1.5] text-[#51696B]">
                    Privacy notice: we use these details only to investigate and
                    answer your request, and keep them for 12 months after
                    it&apos;s closed. Read the{" "}
                    <Link
                      href="/data-protection"
                      className="font-semibold text-[#0C2E30] underline underline-offset-2"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>

                <button
                  type="button"
                  disabled
                  className="flex h-[52px] w-full cursor-not-allowed items-center justify-center rounded-full bg-[#C9D9D9] px-6 text-[16px] font-bold text-[#51696B]"
                >
                  Send request (not yet available)
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
