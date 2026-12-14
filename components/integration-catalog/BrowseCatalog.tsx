import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

type ConnectorCard = {
  name: string;
  icon: string;
  statusLabel: string;
  statusDot: string;
  statusBg: string;
  statusText: string;
  reads: string;
  availability: string;
  dashed?: boolean;
  actions: {
    label: string;
    variant: "primary" | "secondary" | "disabled";
  }[];
};

const CONNECTORS: ConnectorCard[] = [
  {
    name: "Example source A",
    icon: "/images/integration-catalog/icons/connector-a.svg",
    statusLabel: "Verified",
    statusDot: "bg-[#2F8F82]",
    statusBg: "bg-[#E2F7F4]",
    statusText: "text-[#07403C]",
    reads: "[approved class] from [verified source]",
    availability: "Eligible orgs · approved region",
    actions: [
      { label: "Connect", variant: "primary" },
      { label: "View docs", variant: "secondary" },
    ],
  },
  {
    name: "Example source B",
    icon: "/images/integration-catalog/icons/connector-b.svg",
    statusLabel: "Eligibility-gated",
    statusDot: "bg-[#CFA24E]",
    statusBg: "bg-[#FDF4E6]",
    statusText: "text-[#8A6A30]",
    reads: "[approved class] from [verified source]",
    availability: "Eligible orgs · conditional",
    actions: [
      { label: "Check eligibility", variant: "primary" },
      { label: "View docs", variant: "secondary" },
    ],
  },
  {
    name: "Example source C",
    icon: "/images/integration-catalog/icons/connector-c.svg",
    statusLabel: "Invitation-only",
    statusDot: "bg-[#8597A6]",
    statusBg: "bg-[#F1F4F5]",
    statusText: "text-[#51696B]",
    reads: "Access by arrangement",
    availability: "Invitation-only",
    actions: [{ label: "Request information", variant: "secondary" }],
  },
  {
    name: "Example source D",
    icon: "/images/integration-catalog/icons/connector-d.svg",
    statusLabel: "In development",
    statusDot: "bg-[#B9C3C2]",
    statusBg: "bg-[#F1F4F5]",
    statusText: "text-[#7F9794]",
    reads: "Not yet available",
    availability: "In development",
    dashed: true,
    actions: [
      { label: "Connect", variant: "disabled" },
      { label: "Notify me", variant: "secondary" },
    ],
  },
  {
    name: "Example source E",
    icon: "/images/integration-catalog/icons/connector-e.svg",
    statusLabel: "Verified",
    statusDot: "bg-[#2F8F82]",
    statusBg: "bg-[#E2F7F4]",
    statusText: "text-[#07403C]",
    reads: "[approved class] from [verified source]",
    availability: "Eligible orgs · approved region",
    actions: [
      { label: "Connect", variant: "primary" },
      { label: "View docs", variant: "secondary" },
    ],
  },
  {
    name: "Example source F",
    icon: "/images/integration-catalog/icons/connector-f.svg",
    statusLabel: "Eligibility-gated",
    statusDot: "bg-[#CFA24E]",
    statusBg: "bg-[#FDF4E6]",
    statusText: "text-[#8A6A30]",
    reads: "[approved class] from [verified source]",
    availability: "Region-limited",
    actions: [
      { label: "Check eligibility", variant: "primary" },
      { label: "Request information", variant: "secondary" },
    ],
  },
];

/** Section 04 — How you’d browse it (Filter to what applies to you) */
export default function BrowseCatalog() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">How you’d browse it</span>
            </p>

            <SplitText
              as="h2"
              text="Filter to what applies to you"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Facets come only from signed inventory — types, states, directions
              and categories
              <br className="hidden md:inline" /> with real counts, never
              inferred ones. The connectors below are labeled specimens.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 flex flex-wrap items-center gap-2.5 rounded-[14px] border border-[#DCE8E8] bg-white px-[17px] py-[17px] lg:mt-[54px]">
            <span className="mr-1 text-[13px] font-bold leading-[20.8px] text-[#51696B]">
              State
            </span>

            <span className="inline-flex h-10 items-center gap-2 rounded-full border border-[#0A6B66] bg-[#E2F7F4] px-4 text-[13.5px] font-semibold leading-[21.6px] text-[#0A6B66]">
              <span className="size-[9px] rounded-full bg-[#2F8F82]" />
              <span>Verified</span>
            </span>

            <span className="inline-flex h-10 items-center gap-2 rounded-full border border-[#DCE8E8] bg-[#F4F8F8] px-4 text-[13.5px] font-semibold leading-[21.6px] text-[#284648]">
              <span className="size-[9px] rounded-full bg-[#CFA24E]" />
              <span>Gated</span>
            </span>

            <span className="inline-flex h-10 items-center gap-2 rounded-full border border-[#DCE8E8] bg-[#F4F8F8] px-4 text-[13.5px] font-semibold leading-[21.6px] text-[#284648]">
              <span className="size-[9px] rounded-full bg-[#8597A6]" />
              <span>Invite-only</span>
            </span>

            <span className="ml-2 mr-1 text-[13px] font-bold leading-[20.8px] text-[#51696B]">
              Direction
            </span>

            <span className="inline-flex h-10 items-center rounded-full border border-[#0A6B66] bg-[#E2F7F4] px-4 text-[13.5px] font-semibold leading-[21.6px] text-[#0A6B66]">
              Reads from source
            </span>

            <span className="ml-2 mr-1 text-[13px] font-bold leading-[20.8px] text-[#51696B]">
              Category
            </span>

            <span className="inline-flex h-10 items-center rounded-full border border-[#DCE8E8] bg-[#F4F8F8] px-4 text-[13.5px] font-semibold leading-[21.6px] text-[#284648]">
              Source-backed only
            </span>
          </div>
        </Reveal>

        <div className="mt-5 grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {CONNECTORS.map((card, index) => (
            <Reveal key={card.name} delay={index * 50}>
              <div
                className={`flex h-full flex-col justify-between rounded-[16px] border border-[#DCE8E8] bg-white p-[23px] ${
                  card.dashed ? "border-dashed opacity-[0.82]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex size-[44px] shrink-0 items-center justify-center rounded-[11px] bg-[#F4F8F8]">
                      <Image
                        src={card.icon}
                        alt=""
                        width={17}
                        height={17}
                        unoptimized
                        className="size-[17px]"
                      />
                    </span>

                    <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                      <h3 className="truncate text-[16px] font-bold leading-[25.6px] text-[#0C2E30]">
                        {card.name}
                      </h3>

                      <span
                        className={`inline-flex h-[27px] shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-bold leading-[19.2px] ${card.statusBg} ${card.statusText}`}
                      >
                        <span
                          className={`size-2 rounded-full ${card.statusDot}`}
                        />
                        <span>{card.statusLabel}</span>
                      </span>
                    </div>
                  </div>

                  <p className="mt-[22px] text-[13.5px] leading-[20.25px]">
                    <span className="font-semibold text-[#284648]">Reads</span>{" "}
                    <span className="text-[#51696B]">{card.reads}</span>
                    <br />
                    <span className="font-semibold text-[#284648]">
                      Availability
                    </span>{" "}
                    <span className="text-[#51696B]">{card.availability}</span>
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {card.actions.map((action) => {
                    if (action.variant === "primary") {
                      return (
                        <button
                          key={action.label}
                          type="button"
                          className="inline-flex h-[41px] items-center justify-center rounded-[9px] border border-[#10535A] bg-[#10535A] px-4 text-[13px] font-semibold leading-[20.8px] text-[#EAFFF9]"
                        >
                          {action.label}
                        </button>
                      );
                    }
                    if (action.variant === "disabled") {
                      return (
                        <button
                          key={action.label}
                          type="button"
                          disabled
                          aria-disabled="true"
                          className="inline-flex h-[41px] cursor-not-allowed items-center justify-center rounded-[9px] border border-[#DCE8E8] bg-[#F4F8F8] px-4 text-[13px] font-semibold leading-[20.8px] text-[#9FB3B1]"
                        >
                          {action.label}
                        </button>
                      );
                    }
                    return (
                      <button
                        key={action.label}
                        type="button"
                        className="inline-flex h-[41px] items-center justify-center rounded-[9px] border border-[#DCE8E8] bg-white px-4 text-[13px] font-semibold leading-[20.8px] text-[#284648]"
                      >
                        {action.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
