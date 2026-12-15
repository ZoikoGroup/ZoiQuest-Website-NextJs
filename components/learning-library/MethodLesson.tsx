import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const METHOD_STEPS = [
  {
    num: "1",
    title: "Decide in advance",
    description: "Write down the question and provider before you look.",
  },
  {
    num: "2",
    title: "Collect the public answer",
    description: "Only what's openly available.",
  },
  {
    num: "3",
    title: "Note time and place",
    description: "Date, time zone and locale.",
  },
  {
    num: "4",
    title: "Classify what you see",
    description: "Mention, citation or neither.",
  },
  {
    num: "5",
    title: "Check for bias",
    description: "How representative is your sample?",
  },
];

/** Section 09 — Method lesson (Observe AI answers like a researcher) */
export default function MethodLesson() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[430px_1fr] lg:gap-10 min-[1400px]:grid-cols-[528px_648px] min-[1400px]:justify-between">
          <Reveal>
            <div className="relative aspect-[528/422] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/learning-library/method-lesson.webp"
                alt="Observing public AI answers using repeatable methodology"
                fill
                sizes="(min-width: 1400px) 528px, (min-width: 1024px) 430px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Method lesson
              </p>

              <SplitText
                as="h2"
                lines={["Observe AI answers like a", "researcher"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />

              <p className="mt-4 text-[15px] leading-[24px] tracking-normal text-[#51696B] lg:text-[17px] lg:leading-[28.05px]">
                <span className="min-[1400px]:whitespace-nowrap">
                  The manual observation lesson teaches a five-step method that
                  makes one
                </span>
                <br className="hidden min-[1400px]:inline" />{" "}
                <span className="min-[1400px]:whitespace-nowrap">
                  observation understandable and repeatable. It gives you a
                  sample, never a
                </span>
                <br className="hidden min-[1400px]:inline" /> universal score.
              </p>

              <ol className="mt-7 flex flex-col gap-3">
                {METHOD_STEPS.map((step) => (
                  <li key={step.num} className="flex items-start gap-3.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#10535A] text-[14px] font-bold leading-[19.12px] text-white">
                      {step.num}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[16px] font-bold leading-[21.86px] tracking-normal text-[#0C2E30]">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-[14px] font-normal leading-[21px] tracking-normal text-[#51696B]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
