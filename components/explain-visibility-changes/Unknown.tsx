import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";

const PILLS = [
  {
    icon: "/images/explain-visibility-changes/icons/unknown-missing.svg",
    label: "Missing",
  },
  {
    icon: "/images/explain-visibility-changes/icons/unknown-mismatch.svg",
    label: "Mismatch",
  },
  {
    icon: "/images/explain-visibility-changes/icons/unknown-zero.svg",
    label: "Zero",
  },
  {
    icon: "/images/explain-visibility-changes/icons/unknown-restricted.svg",
    label: "Restricted",
  },
];

/** Section 11 — UNKNOWN (No supported explanation is available from the selected evidence.) */
export default function Unknown() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 72.6% 111% at 50% 0%, #0B4F58 0%, #07323A 55%, #062A2E 100%)",
      }}
    >
      <Image
        src="/images/explain-visibility-changes/unknown-background.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-20"
      />

      <Reveal className="relative z-10 w-full">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-[14.8px] px-5 py-20 sm:px-10 lg:px-[72px] lg:py-[96px]">
          <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
            / When there’s no answer
          </p>

          <SplitText
            as="h2"
            lines={[
              "No supported explanation is available",
              "from the selected evidence.",
            ]}
            className="max-w-[900px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
          />

          <p className="text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]">
            That is a finding, not a failure. It never means there is no
            problem.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            {PILLS.map((pill) => (
              <span
                key={pill.label}
                className="inline-flex h-[41px] items-center gap-2 rounded-full border border-white/30 px-[18px] py-2.5 text-[15px] font-semibold leading-[19.12px] text-white"
              >
                <Image
                  src={pill.icon}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
                <span>{pill.label}</span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
