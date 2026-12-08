import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 15 — Version history and corrections (When the method changes, we say so) */
export default function VersionHistory() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[588/440] w-full overflow-hidden rounded-[32px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
              <Image
                src="/images/data-methodology/version-team.png"
                alt="Team reviewing"
                fill
                sizes="(min-width: 1400px) 588px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Version history and corrections
              </p>
              <SplitText
                as="h2"
                lines={["When the method", "changes, we say so"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Each version has an identifier, a date and the definitions that
                changed. A change can break historical comparability, and the
                notice says when.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
