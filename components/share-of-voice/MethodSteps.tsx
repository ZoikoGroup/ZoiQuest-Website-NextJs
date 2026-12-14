import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";

const STEPS = [
  {
    num: "01",
    title: "Collect",
    text: "From approved, rights-cleared sources.",
    image: `${IMG}method-collect.webp`,
    alt: "Collect from approved sources",
  },
  {
    num: "02",
    title: "Qualify",
    text: "Keep only eligible observations.",
    image: `${IMG}method-qualify.webp`,
    alt: "Qualify eligible observations",
  },
  {
    num: "03",
    title: "Count",
    text: "Apply the declared formula and weighting.",
    image: `${IMG}method-count.webp`,
    alt: "Count using declared formula",
  },
  {
    num: "04",
    title: "Interpret",
    text: "State the limits in plain words.",
    image: `${IMG}method-interpret.webp`,
    alt: "Interpret limits in plain words",
  },
  {
    num: "05",
    title: "Recheck",
    text: "Revisit when the cohort or source changes.",
    image: `${IMG}method-recheck.webp`,
    alt: "Recheck when cohort or source changes",
  },
];

/** Section 6 — Method (Collect, qualify, count, interpret, recheck) */
export default function MethodSteps() {
  return (
    <section id="method" className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[920px] flex-col items-center gap-[15px] text-center">
            <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
              / Method
            </p>
            <SplitText
              as="h2"
              text="Collect, qualify, count, interpret, recheck"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Five steps, with no provider-specific claims.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {STEPS.map((step, i) => (
            <Reveal key={step.num} delay={i * 75}>
              <article className="group flex flex-col gap-2">
                <div className="relative h-[200px] w-full overflow-hidden rounded-[24px] bg-[#0B3D44]">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 235px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#00C8B8] px-3 py-[5px] text-[13px] font-bold leading-none text-[#07282C]">
                    {step.num}
                  </span>
                </div>
                <h3 className="pt-2 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-6 text-[#4A5F62]">{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
