import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function PrimaryStorageIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <ellipse
        cx="8"
        cy="3.75"
        rx="5.25"
        ry="1.75"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M2.75 3.75v8.5c0 .97 2.35 1.75 5.25 1.75s5.25-.78 5.25-1.75v-8.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M2.75 8c0 .97 2.35 1.75 5.25 1.75s5.25-.78 5.25-1.75"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function ComputeRuntimeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <rect
        x="4.25"
        y="4.25"
        width="7.5"
        height="7.5"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M6 1.75v2M10 1.75v2M6 12.25v2M10 12.25v2M1.75 6h2M1.75 10h2M12.25 6h2M12.25 10h2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BackupRecoveryIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M8 2.25v6.5m0 0-2.5-2.5m2.5 2.5 2.5-2.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 10.5v2.25c0 .69.56 1.25 1.25 1.25h8.5c.69 0 1.25-.56 1.25-1.25V10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RemoteSupportIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="2.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="m4.1 4.1 2.2 2.2M11.9 4.1 9.7 6.3M4.1 11.9l2.2-2.2M11.9 11.9 9.7 9.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TelemetryLogsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M1.75 8.5h2.5l1.6-4.25 2.6 7.5 1.85-4.75 1.4 1.5h2.55"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function OnwardSubprocessorsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <circle cx="4" cy="8" r="1.75" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="4" r="1.75" stroke="currentColor" strokeWidth="1.4" />
      <circle
        cx="12"
        cy="12"
        r="1.75"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="m5.6 7.1 4.8-2.2M5.6 8.9l4.8 2.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const LOCATION_CARDS = [
  {
    title: "Primary storage",
    description: "Where durable records are kept.",
    image: "/images/sub/7.png",
    imageAlt: "Cloud security and primary storage infrastructure",
    Icon: PrimaryStorageIcon,
  },
  {
    title: "Compute & runtime",
    description: "Where workloads run, which may differ from storage.",
    image: "/images/sub/9.png",
    imageAlt: "Engineers inspecting compute and runtime systems",
    Icon: ComputeRuntimeIcon,
  },
  {
    title: "Backup & disaster recovery",
    description: "Copies kept for recovery, often in another location.",
    image: "/images/sub/10.png",
    imageAlt: "Laptop showing backup and recovery status views",
    Icon: BackupRecoveryIcon,
  },
  {
    title: "Remote support access",
    description: "Where people who may access data for support are based.",
    image: "/images/sub/11.png",
    imageAlt: "Support specialists working remotely with headsets",
    Icon: RemoteSupportIcon,
  },
  {
    title: "Telemetry & logs",
    description: "Operational signals, which may be handled elsewhere.",
    image: "/images/sub/12.png",
    imageAlt: "Engineer monitoring telemetry and system logs",
    Icon: TelemetryLogsIcon,
  },
  {
    title: "Onward subprocessors",
    description:
      "Providers used by our providers, each with their own locations.",
    image: "/images/sub/13.png",
    imageAlt: "Stacked hardware circuit boards representing onward providers",
    Icon: OnwardSubprocessorsIcon,
  },
];

/** Section 04 — LOCATION DIMENSIONS (One country field can't tell the whole story) */
export default function LocationDimensions() {
  return (
    <section
      id="location-description"
      className="w-full bg-[#062428] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
              / Location dimensions
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
              One country field can&apos;t tell the whole story
            </h2>
          </div>

          <p className="max-w-[440px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
            Storage, processing, backups and remote access can each happen in
            different places, so we describe each one separately. A primary
            storage region doesn&apos;t rule out access from elsewhere.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {LOCATION_CARDS.map(
            ({ title, description, image, imageAlt, Icon }) => (
              <article
                key={title}
                className="flex flex-col overflow-hidden rounded-[16px] border border-white/10 bg-[#0B3237]"
              >
                <div className="relative aspect-[25/10] w-full overflow-hidden bg-[#0A3D44]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2">
                    <Icon />
                    <h3 className="text-[15px] font-bold leading-[20px] text-white">
                      {title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-[12.5px] leading-[19px] text-[#9EB7B9]">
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
