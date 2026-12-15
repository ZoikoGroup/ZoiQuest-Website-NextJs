import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function NegotiatedHandshakeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M5.25 7.75 7.5 5.5a2 2 0 0 1 2.83 0l1.92 1.92a1.5 1.5 0 0 1 0 2.12l-1.92 1.92a1.5 1.5 0 0 1-2.12 0L6.5 9.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 8.5 5 6l2.5 2.5L5 11 2.5 8.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SellerEntityBuildingIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M3.25 13.75V4.5l4.75-2.25 4.75 2.25v9.25M2.25 13.75h11.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 6.25h1.25M8.75 6.25H10M6 9h1.25M8.75 9H10"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ReviewDocumentIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M4.25 2.25h5.25l2.25 2.25v9.25H4.25V2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 8h3M6.5 10.5h2.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const PROCUREMENT_CARDS = [
  {
    title: "Negotiated terms",
    description:
      "Commitment, renewal, changes and cancellation are agreed per contract, with every material term visible before you sign.",
    image: "/images/pricing/12.png",
    imageAlt:
      "Procurement lead taking notes while reviewing agreement details at a desk",
    Icon: NegotiatedHandshakeIcon,
  },
  {
    title: "Seller entity & tax",
    description:
      "The contracting entity and how tax is treated will be stated for each market. Tax totals aren't shown yet.",
    image: "/images/pricing/13.png",
    imageAlt:
      "Finance specialist reviewing entity documentation and tax tables on a laptop",
    Icon: SellerEntityBuildingIcon,
  },
  {
    title: "Review documents",
    description:
      "Security, privacy and supplier information come from the Data & Trust pages, not from sales copy.",
    image: "/images/pricing/14.png",
    imageAlt:
      "Team member reviewing compliance and supplier documentation with a laptop",
    Icon: ReviewDocumentIcon,
  },
] as const;

/** Section 10 — ENTERPRISE & PROCUREMENT (What procurement teams will need) */
export default function PricingEnterpriseProcurement() {
  return (
    <section
      id="enterprise-procurement"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Enterprise &amp; procurement
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              What procurement teams
              <br />
              will need
            </h2>
          </div>

          <p className="max-w-[450px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            Enterprise terms are negotiated, and nothing here is a quote or a
            promise of one. These details come from legal and finance sources
            only.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {PROCUREMENT_CARDS.map(
            ({ title, description, image, imageAlt, Icon }) => (
              <article
                key={title}
                className="group relative aspect-[16/11] overflow-hidden rounded-[22px] bg-[#062428] text-white shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
              >
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(6, 36, 40, 0.08) 0%, rgba(6, 36, 40, 0.72) 55%, rgba(6, 36, 40, 0.96) 100%)",
                  }}
                />

                <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
                  <span className="mb-3 inline-flex size-8 items-center justify-center rounded-[9px] border border-white/15 bg-white/10 backdrop-blur-[2px]">
                    <Icon />
                  </span>

                  <h3 className="text-[16px] font-bold leading-[22px] text-white">
                    {title}
                  </h3>

                  <p className="mt-1.5 text-[12px] leading-[18px] text-[#D3E2E3]">
                    {description}
                  </p>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
