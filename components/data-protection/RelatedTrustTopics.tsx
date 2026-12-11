import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/data-protection/";
const ICON = "/images/data-protection/icons/";

const CARDS = [
  {
    eyebrow: "01 · SECURITY",
    title: "Security overview",
    text: "Encryption, identity, monitoring and incident information.",
    image: `${IMG}related-security-overview.webp`,
    href: "/security-overview",
  },
  {
    eyebrow: "02 · ISOLATION",
    title: "Tenant isolation",
    text: "Object, account and tenant boundaries in detail.",
    image: `${IMG}related-tenant-isolation.webp`,
    href: "/#tenant-isolation",
  },
  {
    eyebrow: "03 - PRIVACY",
    title: "Privacy center",
    text: "Legal notices, cookies and individual requests.",
    image: `${IMG}related-privacy-center.webp`,
    href: "/#privacy-policy",
  },
] as const;

export default function RelatedTrustTopics() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Related trust topics
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Go deeper on the topics next door"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 max-w-[700px] text-[17px] leading-[28px] text-[#51696B]">
              Security controls, tenant separation and legal privacy notices
              each have their own page, so nothing here is duplicated or
              blurred.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.06 * i}>
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00C8B8]/50 hover:shadow-[0_18px_40px_-14px_rgba(7,40,44,0.1)]"
              >
                <div className="relative h-[222px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="text-[12px] font-bold tracking-[0.1em] text-[#0A6B66]">
                    {card.eyebrow}
                  </span>
                  <h3 className="text-[19px] font-bold text-[#0C2E30]">
                    {card.title}
                  </h3>
                  <p className="flex-1 text-[15px] leading-[1.6] text-[#51696B]">
                    {card.text}
                  </p>
                  <div className="inline-flex items-center gap-2 pt-2 text-[16px] font-bold text-[#0A6B66]">
                    <span>Read the page</span>
                    <Image
                      src={`${ICON}link-arrow.svg`}
                      alt=""
                      width={16}
                      height={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      unoptimized
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
