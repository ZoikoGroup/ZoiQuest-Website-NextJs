import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const RELATED = [
  {
    image: "/images/approve-governed-actions/related-connect-api.png",
    imageAlt: "Laptop showing API code",
    icon: "/images/approve-governed-actions/icons/related-api.svg",
    title: "Connect via API",
    description: (
      <>
        How scoped, consented access could
        <br className="hidden min-[1400px]:inline" /> work.
      </>
    ),
    href: "/#connect-api",
  },
  {
    image: "/images/approve-governed-actions/related-agent-safety.png",
    imageAlt: "Team reviewing AI governance controls",
    icon: "/images/approve-governed-actions/icons/related-safety.svg",
    title: "Agent Safety",
    description: "Limits placed on AI-assisted actions.",
    href: "/#agent-safety",
  },
  {
    image: "/images/approve-governed-actions/related-audit-trail.png",
    imageAlt: "Colleagues reviewing audit records",
    icon: "/images/approve-governed-actions/icons/related-audit.svg",
    title: "Audit & Decision Trail",
    description: "How decisions are recorded.",
    href: "/#audit-trail",
  },
  {
    image: "/images/approve-governed-actions/related-rights-methodology.png",
    imageAlt: "Research documentation and review notes",
    icon: "/images/approve-governed-actions/icons/related-rights.svg",
    title: "Rights methodology",
    description: (
      <>
        How source and destination rights
        <br className="hidden min-[1400px]:inline" /> are handled.
      </>
    ),
    href: "/#data-rights",
  },
];

/** Section 11 — RELATED (Read the surrounding rules) */
export default function RelatedGuidance() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-[15px]">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Related guidance
            </p>
            <SplitText
              as="h2"
              text="Read the surrounding rules"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 grid grid-cols-1 border-y border-[#DCE8E8] sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {RELATED.map((item, idx) => (
              <Link
                key={item.title}
                href={item.href}
                className={`group flex flex-col border-[#DCE8E8] py-8 transition-colors hover:bg-[#F4F8F8]/60 ${
                  idx > 0 ? "border-t lg:border-l lg:border-t-0" : ""
                } ${idx === 0 ? "lg:pr-6" : "sm:px-6 lg:px-6"} ${
                  idx === RELATED.length - 1 ? "lg:pr-0" : ""
                }`}
              >
                <div className="relative aspect-[267/150] w-full overflow-hidden rounded-[16px] bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 267px, (min-width: 640px) 50vw, 100vw"
                    className="scale-[1.01] object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>

                <span className="mt-[18px] flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>

                <h3 className="mt-[11px] text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-6 text-[#4A5F62]">
                  {item.description}
                </p>

                <span className="mt-auto inline-flex items-center gap-2 pt-3 text-[16px] font-semibold leading-[19.2px] text-[#10535A]">
                  <span>Open</span>
                  <Image
                    src="/images/approve-governed-actions/icons/arrow-teal.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
