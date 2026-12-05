import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STEPS = [
  {
    num: "1",
    title: "Define",
    description:
      "Name the topic, intent, country, language and search surface you care about.",
  },
  {
    num: "2",
    title: "Check",
    description:
      "See what you already own: canonical pages, overlaps and existing coverage.",
  },
  {
    num: "3",
    title: "Compare",
    description:
      "Use only peers that match on task, surface, locale and period.",
  },
  {
    num: "4",
    title: "Review",
    description: "An editor weighs intent fit, content quality and effort.",
  },
  {
    num: "5",
    title: "Verify",
    description:
      "Recheck with comparable evidence before calling anything a result.",
  },
];

/** Section 05 — METHOD (Define, check, compare, review, verify) */
export default function MethodSteps() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-[88px]">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
                / The method
              </p>
              <SplitText
                as="h2"
                lines={["Define, check, compare,", "review, verify"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[543px] text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
                A research process in five steps. A model of the approach,
                <br className="hidden min-[1400px]:inline" /> not a live progress
                bar.
              </p>

              <div className="relative mt-10 aspect-[576/340] w-full overflow-hidden rounded-[28px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
                <Image
                  src="/images/identify-keyword-gaps/method-whiteboard.png"
                  alt="Two colleagues in front of a whiteboard covered in sticky notes"
                  fill
                  sizes="(min-width: 1400px) 576px, (min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute bottom-5 left-5 rounded-[16px] bg-white px-[18px] py-4 shadow-[0_16px_40px_0_rgba(7,40,44,0.2)]">
                  <p className="text-[12px] font-semibold leading-[15.3px] text-[#4A5F62]">
                    A person decides at the end
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <ol className="flex flex-col">
              {STEPS.map((step, idx) => (
                <li
                  key={step.num}
                  className={`grid grid-cols-[56px_1fr] items-start gap-5 py-7 sm:grid-cols-[72px_1fr] ${
                    idx > 0 ? "border-t border-white/[0.16]" : "pt-6"
                  }`}
                >
                  <span
                    className="select-none text-[56px] font-extrabold leading-[56px] tracking-[-0.04em] text-transparent"
                    style={{ WebkitTextStroke: "1.5px #00C8B8" }}
                  >
                    {step.num}
                  </span>

                  <div className="pt-1">
                    <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-6 text-white/75">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
