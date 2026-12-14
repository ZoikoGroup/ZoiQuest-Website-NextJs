import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

/** Section 16 — Evaluate ZoiQuest (Ready to decide with evidence?) */
export default function Cta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div
        className="relative mx-auto flex min-h-[460px] max-w-[1416px] items-center justify-center overflow-hidden rounded-[40px] lg:min-h-[520.3px] lg:rounded-[80px]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(11, 79, 88, 1) 0%, rgba(7, 50, 58, 1) 55%, rgba(6, 42, 46, 1) 100%)",
        }}
      >
        <Image
          src="/images/cmos-growth-leaders/cta-ready-to-decide.png"
          alt=""
          fill
          sizes="(max-width: 1440px) 100vw, 1416px"
          className="object-cover opacity-[0.18]"
        />

        <Reveal className="relative z-10 w-full">
          <div className="mx-auto flex max-w-[876px] flex-col items-center gap-4 px-6 py-16 text-center sm:px-12 lg:py-[114px]">
            <p className="text-sm font-semibold leading-[16.8px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#8FE0D6]">Evaluate ZoiQuest</span>
            </p>
            <SplitText
              as="h2"
              lines={["Ready to decide with evidence?"]}
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[700px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]">
              See how the shift, the evidence and the priorities come together
              for
              <br className="hidden md:inline" /> a leadership team — a demo is
              an evaluation conversation, not a
              <br className="hidden md:inline" /> dashboard with your data.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/#platform"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-7 text-base font-semibold leading-[25.6px] text-[#07332F] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Explore the platform</span>
                <Image
                  src="/images/cmos-growth-leaders/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/7 px-7 text-base font-semibold leading-[25.6px] text-white transition-colors hover:bg-white/15"
              >
                <span>Book a demo</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
