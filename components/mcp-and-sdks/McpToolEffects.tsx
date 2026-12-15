import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ReadEyeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M1.75 8s2.25-4.25 6.25-4.25S14.25 8 14.25 8 12 12.25 8 12.25 1.75 8 1.75 8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="1.75" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function WritePenIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M9.85 3.15 12.85 6.15M3.25 12.75l2.5-.55 7.1-7.1a1.4 1.4 0 0 0-1.98-1.98l-7.1 7.1-.52 2.43Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExternalEgressIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M13.5 2.5 7 9m6.5-6.5-4.25 11L7 9l-4.5-2.25 11-4.25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DestructiveTrashIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.75 4.25h10.5M6.25 2.5h3.5M4.5 4.25l.65 9h5.7l.65-9M6.75 7v3.75M9.25 7v3.75"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CostGaugeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 11.5a6.25 6.25 0 1 1 11 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="m8 8.25 2.5-2.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8.25" r="1" fill="currentColor" />
    </svg>
  );
}

const TOOL_EFFECT_CARDS = [
  {
    title: "Read",
    description: "Returns permitted data. Changes nothing.",
    image: "/images/mcp/8.png",
    imageAlt: "Developer inspecting read-only data output on a laptop",
    Icon: ReadEyeIcon,
  },
  {
    title: "Write",
    description: "Creates or updates records in your tenant.",
    image: "/images/mcp/9.png",
    imageAlt: "Specialist updating tenant records at a workstation",
    Icon: WritePenIcon,
  },
  {
    title: "External egress",
    description: "Sends data outside ZoiQuest.",
    image: "/images/mcp/10.png",
    imageAlt: "Team member reviewing outbound data flow on a laptop",
    Icon: ExternalEgressIcon,
  },
  {
    title: "Destructive",
    description: "Deletes data or can't be undone. Needs human confirmation.",
    image: "/images/mcp/11.png",
    imageAlt: "Engineer checking confirmation steps on a laptop screen",
    Icon: DestructiveTrashIcon,
  },
  {
    title: "Cost",
    description: "Uses quota or may incur charges.",
    image: "/images/mcp/12.png",
    imageAlt: "Usage quota and billing metrics displayed on a laptop",
    Icon: CostGaugeIcon,
  },
] as const;

/** Section 06 — TOOL EFFECTS (Every tool declares what it can change) */
export default function McpToolEffects() {
  return (
    <section
      id="tool-effects"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Tool effects
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Every tool declares what it
              <br />
              can change
            </h2>
          </div>

          <p className="max-w-[460px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            If tools are released, each one would carry a server-verified effect
            class. A description written by a model is never trusted to decide
            this.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
          {TOOL_EFFECT_CARDS.map(
            ({ title, description, image, imageAlt, Icon }) => (
              <article
                key={title}
                className="flex flex-col overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A3D44]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2">
                    <Icon />
                    <h3 className="text-[15px] font-bold leading-[20px] text-[#07282C]">
                      {title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-[12.5px] leading-[19px] text-[#51696B]">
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
