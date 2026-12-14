import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/data-protection/";
const ICON = "/images/data-protection/icons/";

const CONTROLS = [
  {
    icon: `${ICON}min-minimize.svg`,
    title: "Minimize",
    text: "Collect only the fields tied to the stated purpose.",
  },
  {
    icon: `${ICON}min-redact.svg`,
    title: "Redact",
    text: "Remove identifying or sensitive fields before display.",
  },
  {
    icon: `${ICON}min-suppress.svg`,
    title: "Suppress",
    text: "Withhold results that could expose a person or a customer.",
  },
] as const;

export default function PurposeMinimization() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Purpose &amp; minimization
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Only the data a purpose needs"
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.08}>
              <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
                Each data class should have a stated reason for being handled.
                When it isn&apos;t needed in full, it&apos;s reduced before
                anyone sees it.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {CONTROLS.map((item, i) => (
                <Reveal key={item.title} delay={0.06 * i}>
                  <div className="flex h-full flex-col gap-3 rounded-[16px] border border-[#E3ECEC] bg-white p-[21px]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                    />
                    <h3 className="text-[19px] font-bold text-[#0C2E30]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[1.55] text-[#51696B]">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-6">
            <div className="relative h-[320px] overflow-hidden rounded-[20px] sm:h-[420px] lg:h-[470px]">
              <Image
                src={`${IMG}purpose-minimization.webp`}
                alt="Data minimization and redaction workflow"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
