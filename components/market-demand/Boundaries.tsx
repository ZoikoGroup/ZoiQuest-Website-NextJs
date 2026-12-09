import Image from "next/image";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { Reveal } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/market-demand/";
const ICONS = "/images/market-demand/icons/";

const CARDS = [
  {
    image: `${IMG}boundaries-no-tenant-data.webp`,
    alt: "Isolated private workspace boundary illustration",
    icon: `${ICONS}boundaries-tenant.svg`,
    title: "No tenant data",
    text: "No customer-specific demand appears on a public page, and caches are isolated.",
  },
  {
    image: `${IMG}boundaries-zoikovertex-separate.webp`,
    alt: "Separate optional ZoikoVertex boundary illustration",
    icon: `${ICONS}boundaries-zoikovertex.svg`,
    title: "ZoikoVertex is separate",
    text: "An optional, consent-gated product. No merged login or entitlement is implied.",
  },
] as const;

export default function Boundaries() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Boundaries"
          title="What this public page does not show"
          titleClassName={H2}
          center
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.07 * i}>
              <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-[#DCE8E8] bg-white">
                <div className="relative h-[220px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-7 sm:p-8">
                  <div className="flex size-12 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                  <h3 className="text-[22px] font-bold leading-[1.25] text-[#07282C]">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#4A5F62]">
                    {card.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
