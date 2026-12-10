import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/security-overview/";
const ICON = "/images/security-overview/icons/";

const CARDS = [
  {
    image: `${IMG}scope-whats-covered.webp`,
    icon: `${ICON}scope-covered.svg`,
    title: "What's covered",
    text: "Six security control families, what each is meant to do, the evidence it needs, and who reviews it.",
    linkLabel: "See the families",
    href: "#families",
  },
  {
    image: `${IMG}scope-zoiquest-only.webp`,
    icon: `${ICON}scope-zoiquest-only.svg`,
    title: "ZoiQuest only",
    text: "These statements cover ZoiQuest. ZoikoVertex is a separate product, and these statements don't cover it automatically.",
    linkLabel: "View trust boundaries",
    href: "#boundaries",
  },
  {
    image: `${IMG}scope-what-it-isnt.webp`,
    icon: `${ICON}scope-what-it-isnt.svg`,
    title: "What it isn't",
    text: "It isn't a certification, an audit report, a security console or a vulnerability disclosure endpoint, and it promises no service levels.",
    linkLabel: "Certifications, explained",
    href: "#frameworks",
  },
] as const;

export default function ScopeOverview() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">/ Scope</p>
            </Reveal>
            <SplitText
              as="h2"
              text="What this overview covers, and what it doesn't"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[17px] leading-[28px] text-[#51696B]">
              A security design commitment is different from a deployed,
              verified control. This page explains the first and tells you how
              to ask for the second.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.06 * i}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative h-[247px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-4 left-4 flex size-10 items-center justify-center rounded-[10px] bg-white shadow-sm">
                    <Image
                      src={card.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[19px] font-bold text-[#0C2E30]">
                    {card.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[15px] leading-[1.6] text-[#51696B]">
                    {card.text}
                  </p>
                  <Link
                    href={card.href}
                    className="mt-6 inline-flex items-center gap-2 text-[16px] font-bold text-[#0A6B66] transition-opacity hover:opacity-80"
                  >
                    <span>{card.linkLabel}</span>
                    <Image
                      src={`${ICON}link-arrow.svg`}
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
