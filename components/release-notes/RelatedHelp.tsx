import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/release-notes/";
const ICON = "/images/release-notes/icons/";

const CARDS = [
  {
    eyebrow: "GET HELP",
    title: "Documentation",
    text: "Migration guides and how-tos.",
    image: `${IMG}related-documentation.webp`,
    href: "/documentation",
  },
  {
    eyebrow: "GET HELP",
    title: "Help center",
    text: "Troubleshooting answers by symptom.",
    image: `${IMG}related-help-center.webp`,
    href: "/help-center",
  },
  {
    eyebrow: "GET HELP",
    title: "Contact support",
    text: "Verified routes to a person.",
    image: `${IMG}related-contact-support.webp`,
    href: "/contact-support",
  },
  {
    eyebrow: "DATA & TRUST",
    title: "Security overview",
    text: "How we protect accounts and data.",
    image: `${IMG}related-security-overview.webp`,
    href: "/security-overview",
  },
] as const;

export default function RelatedHelp() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / More ways to get help
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Each kind of help has its own home"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 max-w-[700px] text-[17px] leading-[1.65] text-[#51696B]">
              Release notes say what changed. How-to guides, fixes and contact
              routes live on their own pages.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.05 * i}>
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00C8B8]/50 hover:shadow-[0_18px_40px_-14px_rgba(7,40,44,0.1)]"
              >
                <div className="relative h-[183px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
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
                    <span>Visit</span>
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
