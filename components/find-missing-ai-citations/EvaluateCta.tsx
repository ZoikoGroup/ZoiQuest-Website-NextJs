import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/rank-tracking/icons";

/** Section — Evaluate ZoiQuest (Ready to find your citation gaps?) */
export default function EvaluateCta() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1660px] px-5 py-12 sm:py-16">
        <div className="relative overflow-hidden rounded-[28px] bg-[#07292D] px-6 py-14 text-center sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-16 lg:py-[76px]">
          <Image
            src="/images/find/14.png"
            alt=""
            fill
            sizes="(max-width: 1440px) 100vw, 1240px"
            className="object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#06282C]/75"
          />

          <div className="relative mx-auto flex max-w-[640px] flex-col items-center">
            <p className="text-[11px] font-medium tracking-[0.03em] text-[#17C3B2]">
              / Evaluate ZoiQuest
            </p>

            <h2 className="mt-2.5 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] lg:leading-[54px]">
              Ready to find your citation gaps?
            </h2>

            <p className="mt-3.5 max-w-[500px] text-xs leading-[19px] text-[#B8D0D2] sm:text-sm sm:leading-[22px]">
              See how a mentioned-but-not-cited answer becomes a prioritized,
              reviewable opportunity — a demo is an evaluation conversation, not
              a live AI scan.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#platform"
                className="inline-flex items-center gap-2 rounded-full bg-[#00C8B8] px-5 py-2.5 text-xs font-semibold text-[#052926] transition-colors hover:bg-[#19DAC9] sm:text-[13px]"
              >
                <span>Explore the platform</span>
                <ArrowRightIcon className="size-3.5" />
              </Link>

              <Link
                href="/#book-demo"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-[#0A3438]/80 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-[4px] transition-colors hover:bg-[#0F4348]"
              >
                Book a demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
