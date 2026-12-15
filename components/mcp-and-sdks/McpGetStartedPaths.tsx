import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function LearnBookIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 3.5c-1.35-.9-3.1-1.25-5.25-1.25v9.5c2.15 0 3.9.35 5.25 1.25m0-9.5c1.35-.9 3.1-1.25 5.25-1.25v9.5c-2.15 0-3.9.35-5.25 1.25m0-9.5v9.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AvailabilityTargetIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="1.1" fill="currentColor" />
    </svg>
  );
}

function ConnectPlugIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M5.5 2.25v3m5-3v3M3.5 5.25h9v2.25a4.5 4.5 0 0 1-9 0V5.25ZM8 12v1.75"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockPendingIcon() {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#6B8284]"
    >
      <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M7 4.5V7l1.75 1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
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

const PATH_CARDS = [
  {
    title: "Learn",
    status: "Available",
    statusVariant: "available" as const,
    description:
      "Understand MCP concepts, trust boundaries and how ZoiQuest would govern tool use.",
    image: "/images/mcp/1.png",
    imageAlt: "Two teammates reviewing MCP documentation on a laptop",
    Icon: LearnBookIcon,
    action: {
      label: "Read the concepts",
      href: "#how-mcp-works",
    },
    footerNote: null,
  },
  {
    title: "Check availability",
    status: "Available",
    statusVariant: "available" as const,
    description:
      "See the current release status, compatibility and evidence dates.",
    image: "/images/mcp/2.png",
    imageAlt: "Engineer checking release status and compatibility on a laptop",
    Icon: AvailabilityTargetIcon,
    action: {
      label: "View status",
      href: "#release-status",
    },
    footerNote: null,
  },
  {
    title: "Connect",
    status: "Not released",
    statusVariant: "locked" as const,
    description:
      "Opens only once a verified endpoint, tenant role and terms exist. Until then, there's no connect button.",
    image: "/images/mcp/3.png",
    imageAlt: "Team members reviewing connection requirements around a laptop",
    Icon: ConnectPlugIcon,
    action: null,
    footerNote: "Not yet available",
  },
] as const;

/** Section 02 — GET STARTED (Three paths, each saying whether it's open) */
export default function McpGetStartedPaths() {
  return (
    <section
      id="get-started"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Get started
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Three paths, each saying
              <br />
              whether it&apos;s open
            </h2>
          </div>

          <p className="max-w-[440px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            You can learn and check availability today. Connecting stays closed
            until a verified service, tenant policy and terms are live and
            tested.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {PATH_CARDS.map(
            ({
              title,
              status,
              statusVariant,
              description,
              image,
              imageAlt,
              Icon,
              action,
              footerNote,
            }) => {
              const isLocked = statusVariant === "locked";

              return (
                <article
                  key={title}
                  className={`flex flex-col overflow-hidden rounded-[16px] ${
                    isLocked
                      ? "border border-dashed border-[#D3E0E0] bg-[#F5F9F9]"
                      : "border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A3D44]">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Icon />
                          <h3 className="text-[15px] font-bold leading-[20px] text-[#07282C]">
                            {title}
                          </h3>
                        </div>

                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold leading-[16px] ${
                            isLocked
                              ? "bg-[#E9EFEF] text-[#6B8284]"
                              : "bg-[#DFF4F0] text-[#0E7A72]"
                          }`}
                        >
                          {status}
                        </span>
                      </div>

                      <p className="mt-2.5 text-[12.5px] leading-[19px] text-[#51696B]">
                        {description}
                      </p>
                    </div>

                    {action ? (
                      <Link
                        href={action.href}
                        className="group mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-bold leading-[18px] text-[#0E7A72]"
                      >
                        <span>{action.label}</span>
                        <ArrowRightIcon />
                      </Link>
                    ) : (
                      <div className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-medium leading-[18px] text-[#6B8284]">
                        <ClockPendingIcon />
                        <span>{footerNote}</span>
                      </div>
                    )}
                  </div>
                </article>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}
