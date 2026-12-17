import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/zoikovertex-integration/icons/";

const RELATED_LINKS = [
  {
    eyebrow: "DEVELOPER INTEGRATION",
    title: "API overview",
    description: "What the ZoiQuest API covers, and its status.",
    href: "/api-overview",
  },
  {
    eyebrow: "DEVELOPER INTEGRATION",
    title: "Integration catalog",
    description: "Connections and their real availability.",
    href: "/integration-catalog",
  },
  {
    eyebrow: "DEVELOPER INTEGRATION",
    title: "Webhooks",
    description: "Event delivery, signing and retries.",
    href: "/webhooks",
  },
  {
    eyebrow: "DATA & TRUST",
    title: "Agent safety",
    description: "How AI agents are kept within limits.",
    href: "/agent-safety",
  },
] as const;

export default function RelatedDeveloper() {
  return (
    <section className="w-full border-t border-[#EDF3F3] bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[680px] text-center">
          <Reveal>
            <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
              / Related
            </p>
          </Reveal>
          <h2 className={`${H2} mt-3`}>
            <SplitText text="Developer integration" />
          </h2>
          <Reveal delay={120}>
            <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
              More on how ZoiQuest connects with other systems.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_LINKS.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 65}>
              <Link
                href={card.href}
                className="group flex h-full min-h-[203px] flex-col justify-between rounded-[18px] border border-[#E3ECEC] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0A6B66]">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-3 text-lg font-bold leading-[1.3] text-[#0C2E30]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.55] text-[#4C6669]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-[#0A6B66]">
                  <span>Visit</span>
                  <Image
                    src={`${ICON}related-arrow.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
