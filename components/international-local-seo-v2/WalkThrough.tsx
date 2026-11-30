import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

/** Section 6 — See it in context (walk through your markets with our team) */
export default function WalkThrough() {
  return (
    <section className="w-full bg-white py-16 lg:py-20">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 rounded-[24px] border border-[#DCE8E8] bg-[#F4F8F8] p-5 sm:p-8 lg:grid-cols-[620px_1fr] lg:gap-14 lg:p-0 lg:py-12 lg:pl-0">
            <div className="relative h-[280px] overflow-hidden rounded-[14px] shadow-[0_24px_50px_-24px_rgba(7,40,44,0.45)] sm:h-[420px] lg:-ml-px">
              <Image
                src="/images/international-local-seo-v2/walkthrough-team-session.webp"
                alt="Presenter walking a small team through findings at a meeting table"
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 lg:pr-12">
              <Eyebrow>See it in context</Eyebrow>
              <SplitText as="h2" lines={["Walk through your", "markets with our team"]} className={H2_FIT} />
              <p className="text-[17px] leading-[27px] text-[#51696B] sm:text-lg sm:leading-7">
                A guided session on how scope, evidence and limits apply to the
                markets you care about.
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-5">
                <Link
                  href="/#book-demo"
                  className="inline-flex items-center rounded-full bg-[#10535A] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#0C3E42]"
                >
                  Book a demo
                </Link>
                <p className="text-[13px] text-[#466B6F]">Availability depends on staffing and your market.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
