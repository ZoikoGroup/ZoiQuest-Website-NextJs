import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DISCLOSURES = [
  {
    label: "Direction",
    icon: "/images/integration-catalog/icons/disclose-1.svg",
    description:
      "What is read, and from where — stated per interface, never a blanket bidirectional promise.",
  },
  {
    label: "Data class & rights",
    icon: "/images/integration-catalog/icons/disclose-2.svg",
    description:
      "The data classification, PII status, permitted purposes and any transfer restrictions.",
  },
  {
    label: "Access state",
    icon: "/images/integration-catalog/icons/disclose-3.svg",
    description:
      "Verified, eligibility-gated, invitation-only or in development — with what that allows.",
  },
  {
    label: "Permissions & consent",
    icon: "/images/integration-catalog/icons/disclose-4.svg",
    description:
      "Who may connect, grant and revoke, and the tenant boundaries that apply.",
  },
  {
    label: "Owner & verification",
    icon: "/images/integration-catalog/icons/disclose-5.svg",
    description:
      "The review owner and the UTC date the listing was last verified.",
  },
  {
    label: "Availability",
    icon: "/images/integration-catalog/icons/disclose-6.svg",
    description:
      "The organizations, plans and regions a connector is actually available to.",
  },
];

/** Section 06 — What every listing discloses (No card without its context) */
export default function ListingDisclosures() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">
                What every listing discloses
              </span>
            </p>

            <SplitText
              as="h2"
              text="No card without its context"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              A listing is only allowed to exist once it can state these
              honestly — the facts that
              <br className="hidden md:inline" /> decide whether an integration
              is safe and suitable for you.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 border-t-2 border-[#0C2E30] lg:mt-[64px]">
            {DISCLOSURES.map((row) => (
              <div
                key={row.label}
                className="grid min-h-[75px] grid-cols-1 items-center gap-2 border-b border-[#DCE8E8] py-4 md:grid-cols-[260px_1fr] md:gap-8"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={row.icon}
                    alt=""
                    width={21}
                    height={21}
                    unoptimized
                    className="size-[21px] shrink-0"
                  />
                  <span className="text-[19px] font-bold leading-[24.7px] text-[#0C2E30]">
                    {row.label}
                  </span>
                </div>

                <p className="text-[16px] leading-[25.6px] text-[#284648]">
                  {row.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
