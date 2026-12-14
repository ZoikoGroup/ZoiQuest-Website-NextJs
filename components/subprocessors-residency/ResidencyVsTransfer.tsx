import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ResidencyPinIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 14s4.75-4.15 4.75-7.75a4.75 4.75 0 1 0-9.5 0C3.25 9.85 8 14 8 14Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle
        cx="8"
        cy="6.25"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function TransferArrowsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M11.5 3.5H2.75m0 0 2.25-2m-2.25 2 2.25 2M4.5 12.5h8.75m0 0-2.25-2m2.25 2-2.25 2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CaveatCrossIcon() {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#C2593F]"
    >
      <path
        d="m4.25 4.25 5.5 5.5m0-5.5-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const COMPARISON_CARDS = [
  {
    title: "Residency",
    description:
      "A documented fact or commitment about where defined categories of data are stored or processed.",
    caveat:
      "Doesn't prove there's no remote access, backup or telemetry elsewhere",
    image: "/images/sub/15.png",
    imageAlt: "Investigator reviewing files and notes in an archive room",
    Icon: ResidencyPinIcon,
  },
  {
    title: "Cross-border transfer",
    description:
      "Assessed for the specific people involved, the access and the data flow. A transfer mechanism applies only where it's needed and has been verified.",
    caveat: 'No blanket "covered by standard clauses" claim',
    image: "/images/sub/16.png",
    imageAlt:
      "Specialist monitoring data flows across multiple displays with a headset",
    Icon: TransferArrowsIcon,
  },
];

const TRANSFER_BASES = [
  {
    title: "Adequacy decisions",
    description:
      "Where a regulator recognises a destination. Applicability is case-specific.",
  },
  {
    title: "Contractual safeguards",
    description:
      "Clauses agreed for a specific flow, once counsel has verified them.",
  },
  {
    title: "Other bases",
    description: "Described only where legal review confirms them.",
  },
];

/** Section 06 — RESIDENCY VS TRANSFER (Where data sits and who reaches it are separate questions) */
export default function ResidencyVsTransfer() {
  return (
    <section
      id="residency-vs-transfer"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Residency vs transfer
          </p>
          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[36px] lg:text-[38px]">
            Where data sits and who reaches it are
            <br className="hidden sm:inline" /> separate questions
          </h2>
          <p className="mt-3.5 text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            International access and transfers are assessed for each data flow
            under the law that applies. A generic label never proves every
            transfer is lawful.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-2">
          {COMPARISON_CARDS.map(
            ({ title, description, caveat, image, imageAlt, Icon }) => (
              <article
                key={title}
                className="flex flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
              >
                <div className="relative aspect-[22/9] w-full overflow-hidden bg-[#0A3D44]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <Icon />
                      <h3 className="text-[16px] font-bold leading-[22px] text-[#07282C]">
                        {title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-[13px] leading-[20px] text-[#51696B]">
                      {description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-[#EDF3F3] pt-3.5 text-[12px] font-medium leading-[17px] text-[#C2593F]">
                    <CaveatCrossIcon />
                    <span>{caveat}</span>
                  </div>
                </div>
              </article>
            ),
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
          {TRANSFER_BASES.map(({ title, description }) => (
            <div
              key={title}
              className="rounded-[14px] border border-[#E3ECEC] bg-white px-5 py-4 shadow-[0_2px_10px_rgba(7,40,44,0.03)]"
            >
              <h3 className="text-[14px] font-bold leading-[20px] text-[#07282C]">
                {title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[18px] text-[#51696B]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
