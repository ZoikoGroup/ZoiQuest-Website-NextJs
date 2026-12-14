import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ArrowRightIcon() {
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

const GOVERNANCE_CARDS = [
  {
    eyebrow: "PRIVACY",
    title: "Privacy center",
    description: "Notices and personal-data requests.",
    href: "/privacy-center",
    image: "/images/sub/20.png",
    imageAlt: "Operations specialist handling privacy and data requests",
  },
  {
    eyebrow: "SECURITY",
    title: "Security overview",
    description: "Control families and evidence status.",
    href: "/security",
    image: "/images/sub/21.png",
    imageAlt: "Analyst pointing at security control metrics on a display",
  },
  {
    eyebrow: "03 · GOVERNANCE",
    title: "Data rights & licensing",
    description: "Usage restrictions and terms.",
    href: "/data-rights-and-licensing",
    image: "/images/sub/22.png",
    imageAlt: "Team reviewing data licensing terms and dashboards",
  },
  {
    eyebrow: "02 · GOVERNANCE",
    title: "Audit & decision trail",
    description: "What decisions record.",
    href: "/audit-and-decision-trail",
    image: "/images/sub/23.png",
    imageAlt: "Specialist reviewing audit and governance documentation",
  },
];

/** Section 12 — RELATED GOVERNANCE (Where the rest of the picture lives) */
export default function RelatedGovernance() {
  return (
    <section
      id="related-governance"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[660px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Related governance
          </p>
          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[36px] lg:text-[38px]">
            Where the rest of the picture lives
          </h2>
          <p className="mt-3.5 text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            Privacy, security, rights and records each have their own page, so
            responsibilities
            <br className="hidden sm:inline" /> never blur together.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {GOVERNANCE_CARDS.map(
            ({ eyebrow, title, description, href, image, imageAlt }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A3D44]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase leading-[16px] tracking-[0.08em] text-[#0E7A72]">
                      {eyebrow}
                    </p>
                    <h3 className="mt-2 text-[16px] font-bold leading-[22px] text-[#07282C]">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[19px] text-[#51696B]">
                      {description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold leading-[18px] text-[#0E7A72]">
                    <span>Read</span>
                    <ArrowRightIcon />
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
