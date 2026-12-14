import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/contact-support/icons/";

export default function TrueReceipt() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div className="mx-auto max-w-[1240px] rounded-[28px] bg-[#F4F8F8] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
        <div className="max-w-[760px]">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Step 4 · Confirmation
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text='"Received" means someone has it'
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#51696B]">
              We&apos;ll only say your request arrived when the support system
              sends back a case reference. If sending fails, we keep your safe
              details and offer another route.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col justify-between gap-3 rounded-[18px] border border-[#BFDCD9] bg-white p-[25px]">
              <div className="flex items-center gap-2.5">
                <Image
                  src={`${ICON}receipt-success.svg`}
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px] shrink-0"
                  aria-hidden="true"
                />
                <h3 className="text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                  Request received
                </h3>
              </div>
              <p className="text-[15px] leading-[1.55] text-[#51696B]">
                Case reference{" "}
                <strong className="font-bold text-[#0C2E30]">
                  ZQ-SUP-2026-004817
                </strong>{" "}
                issued by the support system. Keep it for follow-ups.
              </p>
              <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0A6B66]">
                SHOWN ONLY WITH A REAL RECEIPT
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col justify-between gap-3 rounded-[18px] border border-[#F2C9B5] bg-white p-[25px]">
              <div className="flex items-center gap-2.5">
                <Image
                  src={`${ICON}receipt-fail.svg`}
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px] shrink-0"
                  aria-hidden="true"
                />
                <h3 className="text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                  We couldn&apos;t confirm your request
                </h3>
              </div>
              <p className="text-[15px] leading-[1.55] text-[#51696B]">
                Nothing was sent. Your text is saved here. Try again, or use{" "}
                <a
                  href="mailto:support@zoiquest.example"
                  className="underline underline-offset-2"
                >
                  support@zoiquest.
                </a>
                com
              </p>
              <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#8A3A12]">
                NO FAKE SUCCESS AFTER A TIMEOUT
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
