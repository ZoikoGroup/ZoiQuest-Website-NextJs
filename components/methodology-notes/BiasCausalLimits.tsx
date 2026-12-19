import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/methodology-notes/";
const ICON = "/images/methodology-notes/icons/";

const BIAS_CARDS = [
  {
    title: "Selection bias",
    description: "Who got into the sample can skew the result.",
    image: "bias-selection.webp",
    icon: "bias-selection.svg",
  },
  {
    title: "Confounding",
    description: "A third factor can explain an apparent link.",
    image: "bias-confounding.webp",
    icon: "bias-confounding.svg",
  },
  {
    title: "Model and locale variation",
    description: "AI answers change by run, place, device and time.",
    image: "bias-variation.webp",
    icon: "bias-variation.svg",
  },
] as const;

export default function BiasCausalLimits() {
  return (
    <section className="w-full bg-white py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_537px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Bias &amp; causal limits
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="What a result can't tell you" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#4C6669]">
              Most search and AI research is observational. Method notes spell
              out the biases that could shape a result, and never claim one
              thing caused another without a suitable design.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BIAS_CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 80}>
              <article className="group relative flex h-[380px] flex-col justify-end overflow-hidden rounded-[20px] p-6 text-white">
                <Image
                  src={`${IMG}${card.image}`}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7,40,44,0.12) 0%, rgba(7,40,44,0.88) 72%, rgba(7,40,44,0.96) 100%)",
                  }}
                />
                <div className="relative z-10 flex flex-col">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#00C8B8]/15 backdrop-blur-sm">
                    <Image
                      src={`${ICON}${card.icon}`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-xl font-bold leading-[1.25] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.55] text-[#DCE6E7]">
                    {card.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
