import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/documentation/";
const ICON = "/images/documentation/icons/";

const CARDS = [
  {
    eyebrow: "GET HELP",
    title: "Help center",
    description:
      "Answers to everyday account, billing and workspace questions.",
    href: "/help-center",
    image: "related-help-center.webp",
  },
  {
    eyebrow: "GET HELP",
    title: "Contact us",
    description:
      "Reach Support or our team directly when you need a human answer.",
    href: "/contact-support",
    image: "related-contact-us.webp",
  },
  {
    eyebrow: "GET HELP",
    title: "Release notes",
    description:
      "Verified product changes, version numbers and deprecation notices.",
    href: "/release-notes",
    image: "related-release-notes.webp",
  },
  {
    eyebrow: "LEARN",
    title: "Learning library",
    description:
      "Methodology notes, playbooks and concepts behind ZoiQuest data.",
    href: "/#learning-library",
    image: "related-learning-library.webp",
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
            <p className="mt-4 text-[17px] leading-[1.6] text-[#51696B]">
              Product tasks live here. Quick answers, support requests, release
              records and deeper methodology sit alongside it.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.05 * i}>
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E3ECEC] bg-[#F8FBFB] transition-all hover:border-[#BFDCD9] hover:bg-white hover:shadow-[0_14px_34px_rgba(7,40,44,0.06)]"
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
                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A6B66]">
                      {card.eyebrow}
                    </span>
                    <h3 className="mt-2 text-[20px] font-bold leading-[1.3] text-[#0C2E30]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#51696B]">
                      {card.description}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 text-[14px] font-bold text-[#0A6B66]">
                    <span>Open</span>
                    <Image
                      src={`${ICON}link-arrow.svg`}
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
