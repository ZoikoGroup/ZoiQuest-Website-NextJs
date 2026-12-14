import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/help-center/";
const ICON = "/images/help-center/icons/";

const CARDS = [
  {
    eyebrow: "GET HELP",
    title: "Documentation",
    description: "How-to guides and technical reference.",
    href: "/documentation",
    image: "related-documentation.webp",
  },
  {
    eyebrow: "GET HELP",
    title: "Contact us",
    description: "Verified channels to reach a person.",
    href: "/contact-support",
    image: "related-contact.webp",
  },
  {
    eyebrow: "GET HELP",
    title: "Release notes",
    description: "What changed, and in which version.",
    href: "/release-notes",
    image: "related-release-notes.webp",
  },
  {
    eyebrow: "DATA & TRUST",
    title: "Security overview",
    description: "How we protect accounts and data.",
    href: "/security-overview",
    image: "related-security.webp",
  },
] as const;

export default function RelatedHelp() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[740px] text-center">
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
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
              The Help center covers troubleshooting. How-to guides, contact
              channels and release news live on their own pages.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.05 * i}>
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white transition-all hover:border-[#BFDCD9] hover:shadow-[0_14px_34px_rgba(7,40,44,0.06)]"
              >
                <div className="relative h-[183px] w-full overflow-hidden bg-[#E9F1F1]">
                  <Image
                    src={`${IMG}${card.image}`}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3.5 p-6">
                  <div className="space-y-2.5">
                    <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0A6B66]">
                      {card.eyebrow}
                    </p>
                    <h3 className="text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                      {card.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#51696B]">
                      {card.description}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 pt-1 text-[16px] font-bold text-[#0A6B66]">
                    <span>Visit</span>
                    <Image
                      src={`${ICON}related-arrow.svg`}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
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
