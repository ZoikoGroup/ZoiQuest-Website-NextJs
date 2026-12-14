import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function SecurityShieldIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25 12.75 4.4v3.6c0 2.95-2 4.95-4.75 6-2.75-1.05-4.75-3.05-4.75-6V4.4L8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m6.35 8.1 1.15 1.15 2.25-2.3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ResidencyPinIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 13.5s4.5-3.6 4.5-7.25a4.5 4.5 0 1 0-9 0C3.5 9.9 8 13.5 8 13.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle
        cx="8"
        cy="6.25"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

function LicensingScrollIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M5 2.5h6.5a1.25 1.25 0 0 1 1.25 1.25v7.5a2 2 0 0 1-2 2H4.25a1.5 1.5 0 0 1-1.5-1.5V4.5c0-.83.67-1.5 1.5-1.5H5v8.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.25 5.5h3M7.25 8h2.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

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

const SECURITY_CARDS = [
  {
    title: "Security overview",
    description: "Control families and evidence status. No badges are shown.",
    href: "/security-overview",
    image: "/images/pricing/8.png",
    imageAlt:
      "Security lead reviewing compliance controls and reports at a desk",
    Icon: SecurityShieldIcon,
  },
  {
    title: "Subprocessors & residency",
    description: "Where data is, described by dimension.",
    href: "/subprocessors-residency",
    image: "/images/pricing/9.png",
    imageAlt:
      "Analyst inspecting regional data residency documentation and charts",
    Icon: ResidencyPinIcon,
  },
  {
    title: "Data rights & licensing",
    description: "What data may be used, and how.",
    href: "/data-rights-licensing",
    image: "/images/pricing/10.png",
    imageAlt:
      "Specialist reviewing data licensing terms and summary sheets on a laptop",
    Icon: LicensingScrollIcon,
  },
] as const;

/** Section 08 — SECURITY & DATA RIGHTS (Plan names never imply security or data guarantees) */
export default function PricingSecurityAndDataRights() {
  return (
    <section
      id="security-and-data-rights"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[700px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Security &amp; data rights
          </p>
          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
            Plan names never imply security or
            <br />
            data guarantees
          </h2>
          <p className="mt-3.5 text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            Certifications, data location and data rights aren&apos;t tier
            features. Each is covered on its own evidence-backed page.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {SECURITY_CARDS.map(
            ({ title, description, href, image, imageAlt, Icon }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
              >
                <div className="relative aspect-[20/10] w-full overflow-hidden bg-[#0A3D44]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <Icon />
                      <h3 className="text-[15.5px] font-bold leading-[20px] text-[#07282C]">
                        {title}
                      </h3>
                    </div>

                    <p className="mt-2 text-[12.5px] leading-[19px] text-[#51696B]">
                      {description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-bold leading-[18px] text-[#0E7A72]">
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
