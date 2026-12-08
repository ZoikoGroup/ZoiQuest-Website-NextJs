import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";
const ICON = "/images/share-of-voice/icons/";

const GOVERNANCE_CARDS = [
  {
    image: `${IMG}governance-enterprise-boundary.webp`,
    alt: "Enterprise boundary architecture",
    icon: `${ICON}governance-enterprise.svg`,
    title: "Enterprise boundary",
    text: "No tenant data or private rows appear on this public page.",
  },
  {
    image: `${IMG}governance-zoikovertex-separate.webp`,
    alt: "ZoikoVertex separation model",
    icon: `${ICON}governance-zoikovertex.svg`,
    title: "ZoikoVertex is separate",
    text: "An optional, consent-gated product. No merged login or entitlement is implied.",
  },
];

/** Section 12 — Governance (Public explanation, private data kept private) */
export default function Governance() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[920px] flex-col items-center gap-[15px] text-center">
            <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
              / Governance
            </p>
            <SplitText
              as="h2"
              text="Public explanation, private data kept private"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          {GOVERNANCE_CARDS.map((card, i) => (
            <Reveal key={card.title} delay={i * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#DCE8E8] bg-white transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(7,40,44,0.28)]">
                <div className="relative h-[220px] w-full shrink-0 overflow-hidden bg-[#0B3D44]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 608px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col gap-3 p-7">
                  <div className="flex size-12 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </div>
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-6 text-[#4A5F62]">
                    {card.text}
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
