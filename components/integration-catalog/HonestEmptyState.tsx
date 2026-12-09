import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 05 — The honest empty state (When there’s nothing to show, we say so) */
export default function HonestEmptyState() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">The honest empty state</span>
            </p>

            <SplitText
              as="h2"
              text="When there’s nothing to show, we say so"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              The easiest way to mislead a developer is a page full of
              connectors that don’t work. If
              <br className="hidden md:inline" /> the signed inventory is empty,
              the catalog says exactly that.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 flex flex-col items-center rounded-[20px] border-2 border-dashed border-[#DCE8E8] bg-white px-6 py-[50px] text-center lg:mt-[64px]">
            <span className="flex size-[58px] items-center justify-center rounded-[16px] border border-[#DCE8E8] bg-white">
              <Image
                src="/images/integration-catalog/icons/empty-state.svg"
                alt=""
                width={17}
                height={17}
                unoptimized
                className="size-[17px]"
              />
            </span>

            <h3 className="mt-4 text-[22px] font-bold leading-[23.76px] tracking-[-0.018em] text-[#0C2E30]">
              No integrations are publicly confirmed in this catalog yet
            </h3>

            <p className="mt-[10px] max-w-[540px] text-[15.5px] leading-[24.8px] text-[#51696B]">
              This is an educational state, not a claim about the platform’s
              capabilities.
              <br className="hidden sm:inline" /> Listings appear only after an
              inventory review with signed evidence.
            </p>

            <Link
              href="/#book-demo"
              className="mt-5 inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-semibold leading-[25.6px] text-[#07332F] transition-colors hover:bg-[#19DAC9]"
            >
              <span>Request integration information</span>
              <Image
                src="/images/integration-catalog/icons/arrow-dark.svg"
                alt=""
                width={18}
                height={18}
                unoptimized
                className="size-[18px] shrink-0"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
