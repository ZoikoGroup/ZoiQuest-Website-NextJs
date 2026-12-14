import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { ArrowRightIcon } from "@/components/rank-tracking/icons";
import { Eyebrow } from "@/components/rank-tracking/ui";
import { IMG, Lines } from "./ui";

/** Section 24 — Reporting walkthrough (closing CTA) */
export default function Cta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div className="relative mx-auto flex min-h-[560px] max-w-[1416px] items-end overflow-hidden rounded-[40px] bg-[#DDE7E6] sm:items-center lg:min-h-[611px] lg:rounded-[64px]">
        <Image
          src={`${IMG}/cta-reporting-walkthrough.webp`}
          alt=""
          fill
          sizes="(max-width: 1440px) 100vw, 1416px"
          className="object-cover object-[70%_center]"
        />

        <Reveal className="relative z-10 w-full p-4 sm:p-12">
          <div className="flex max-w-[620px] flex-col items-start gap-4 rounded-[28px] bg-white p-7 shadow-[0_24px_60px_-24px_rgba(8,41,46,0.35)] sm:p-11 lg:rounded-[40px]">
            <Eyebrow>Reporting walkthrough</Eyebrow>
            <SplitText
              as="h2"
              lines={["See how a report could", "be reviewed before it is", "read."]}
              className="text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#0C2E30] sm:text-[44px] sm:leading-[50px]"
            />
            <p className="text-[15px] leading-6 text-[#51696B]">
              <Lines
                text={[
                  "If a qualified route is available, a team contact will walk through the",
                  "proposed report design. Your details are used only to respond to this",
                  "request.",
                ]}
              />
            </p>
            <div className="flex flex-col items-start gap-3 pt-2">
              <Link
                href="/#book-demo"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0F5A5E] px-7 py-3.5 text-base font-semibold leading-[25.6px] text-white transition-colors hover:bg-[#0C4A4D]"
              >
                <span>Request a reporting walkthrough</span>
                <ArrowRightIcon className="size-[18px] shrink-0" />
              </Link>
              <Link
                href="/#data-methodology"
                className="inline-flex items-center rounded-full border border-[#DCE8E8] bg-white px-7 py-3.5 text-base font-semibold leading-[25.6px] text-[#0C2E30] transition-colors hover:bg-[#F4F8F8]"
              >
                Explore methodology
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
