import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/zoikovertex-integration/";
const ICON = "/images/zoikovertex-integration/icons/";

const SAFETY_POINTS = [
  {
    icon: "safety-1.svg",
    text: "Model output is checked, never obeyed blindly",
  },
  {
    icon: "safety-2.svg",
    text: "High-impact changes always need a person",
  },
  {
    icon: "safety-3.svg",
    text: "Every decision is recorded with its version",
  },
] as const;

export default function AiSafety() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_508px] lg:gap-16">
          <div className="max-w-[668px]">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / AI safety
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="A suggestion is not an instruction" />
            </h2>
            <Reveal delay={120}>
              <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
                AI-generated recommendations are treated as untrusted input.
                Permissions, policies and approvals are enforced outside the
                model, so no text in a page or prompt can trigger an action on
                its own.
              </p>
            </Reveal>

            <ul className="mt-7 flex flex-col gap-3.5">
              {SAFETY_POINTS.map((point, idx) => (
                <Reveal key={point.text} delay={160 + idx * 50}>
                  <li className="flex items-center gap-3">
                    <Image
                      src={`${ICON}${point.icon}`}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] font-semibold text-[#0C2E30]">
                      {point.text}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={160}>
            <div className="relative h-[380px] w-full overflow-hidden rounded-[20px] sm:h-[508px]">
              <Image
                src={`${IMG}ai-safety-visual.webp`}
                alt="Policy enforcement boundary separating AI suggestions from authorized actions"
                fill
                sizes="(max-width: 1024px) 100vw, 508px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
