import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ArrowRightSmallIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
    >
      <path
        d="M3.25 8h9.5m0 0L9 4.25M12.75 8 9 11.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const LEARN_MORE_CARDS = [
  {
    eyebrow: "Company",
    title: "About ZoiQuest",
    description: "Who we are and what we stand for.",
    href: "/about",
    image: "/images/careers/15.png",
    imageAlt:
      "Modern open-plan ZoiQuest office workspace with rows of desks and monitors",
  },
  {
    eyebrow: "Company",
    title: "Newsroom",
    description: "Company news and announcements.",
    href: "/newsroom",
    image: "/images/careers/16.png",
    imageAlt: "Team members collaborating in a bright newsroom office",
  },
  {
    eyebrow: "Company",
    title: "Contact us",
    description: "Other ways to reach us.",
    href: "/contact-us",
    image: "/images/careers/17.png",
    imageAlt: "Support specialists wearing headsets smiling at their desks",
  },
  {
    eyebrow: "Data & trust",
    title: "Security overview",
    description: "How we protect customer data.",
    href: "/security-overview",
    image: "/images/careers/18.png",
    imageAlt:
      "Security team reviewing digital protection systems on large monitors",
  },
] as const;

export default function CareersLearnMoreSection() {
  return (
    <section
      id="learn-more"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[700px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Learn more
          </p>

          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
            Get to know ZoiQuest
          </h2>

          <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            More about who we are and how we work.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
          {LEARN_MORE_CARDS.map(
            ({ eyebrow, title, description, href, image, imageAlt }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF4F4]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[9.5px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#0E7A72]">
                      {eyebrow}
                    </p>
                    <h3 className="mt-1.5 text-[15px] font-bold leading-[20px] text-[#07282C]">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-[18px] text-[#51696B]">
                      {description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold leading-[16px] text-[#0E7A72]">
                    <span>Visit</span>
                    <ArrowRightSmallIcon />
                  </div>
                </div>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
