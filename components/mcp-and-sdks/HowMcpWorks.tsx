import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function HostBotIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="3"
        y="4.5"
        width="10"
        height="8.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M8 2v2.5M6 8.25v1M10 8.25v1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ClientPlugIcon() {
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

function ServerStackIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <rect
        x="2"
        y="3"
        width="12"
        height="4"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="2"
        y="9"
        width="12"
        height="4"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="4.5" cy="5" r="0.7" fill="currentColor" />
      <circle cx="4.5" cy="11" r="0.7" fill="currentColor" />
    </svg>
  );
}

function TenantDatabaseIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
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

function FlowArrowIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#7D9294]"
    >
      <path
        d="M3.25 8h9.5m0 0L9.25 4.5M12.75 8 9.25 11.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ToolsWrenchIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m9.8 3.2 3 3-6.6 6.6H3.2v-3l6.6-6.6Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ResourcesDocIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M4 2.25h5.5l2.75 2.75v8.75H4V2.25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 2.25V5h2.75M6.25 8h3.5M6.25 10.75h2.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PromptsBubbleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M3 3.25h10v7.5H6.5L3.5 13v-2.25H3v-7.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ARCHITECTURE_NODES = [
  {
    eyebrow: "HOST",
    title: "AI application",
    description: "Where the user works. Model output isn't trusted.",
    Icon: HostBotIcon,
    featured: false,
  },
  {
    eyebrow: "CLIENT",
    title: "MCP client",
    description: "Speaks the protocol on the host's behalf.",
    Icon: ClientPlugIcon,
    featured: false,
  },
  {
    eyebrow: "SERVER · PROPOSED",
    title: "ZoiQuest server",
    description: "Checks policy on every call. Not released.",
    Icon: ServerStackIcon,
    featured: true,
  },
  {
    eyebrow: "SERVICES",
    title: "Tenant data",
    description: "Reached only with scoped, server-side authority.",
    Icon: TenantDatabaseIcon,
    featured: false,
  },
] as const;

const CAPABILITY_CARDS = [
  {
    title: "Tools",
    description:
      "Actions a client can ask the server to carry out, each with a declared effect.",
    image: "/images/mcp/4.png",
    imageAlt: "Colleagues collaborating over a laptop and charts",
    Icon: ToolsWrenchIcon,
  },
  {
    title: "Resources",
    description:
      "Context the server can share, scoped to what the user may see.",
    image: "/images/mcp/5.png",
    imageAlt: "Laptop showing workflow steps alongside notes",
    Icon: ResourcesDocIcon,
  },
  {
    title: "Prompts",
    description:
      "Reusable templates a server can offer. Shown only if they're released.",
    image: "/images/mcp/6.png",
    imageAlt: "Team discussing interface templates around a laptop",
    Icon: PromptsBubbleIcon,
  },
] as const;

/** Section 03 — HOW MCP WORKS (Host, client, server and the services behind them) */
export default function HowMcpWorks() {
  return (
    <section
      id="how-mcp-works"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / How MCP works
          </p>
          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[36px] lg:text-[38px]">
            Host, client, server and the services
            <br className="hidden sm:inline" /> behind them
          </h2>
          <p className="mt-3.5 text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            MCP is an open protocol that lets AI applications use tools and
            context from servers. These are standard concepts, explained here
            without implying that ZoiQuest implements every feature.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 items-center gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_20px_minmax(0,1fr)_20px_minmax(0,1fr)_20px_minmax(0,1fr)]">
          {ARCHITECTURE_NODES.map(
            ({ eyebrow, title, description, Icon, featured }, index) => (
              <div key={title} className="contents">
                <div
                  className={`flex h-full flex-col justify-between rounded-[14px] p-4 sm:p-5 ${
                    featured
                      ? "bg-[#0F494E] text-white shadow-[0_10px_28px_rgba(7,40,44,0.14)]"
                      : "border border-[#E3ECEC] bg-white text-[#07282C] shadow-[0_2px_10px_rgba(7,40,44,0.03)]"
                  }`}
                >
                  <div>
                    <p
                      className={`text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] ${
                        featured ? "text-[#00C8B8]" : "text-[#7D9294]"
                      }`}
                    >
                      {eyebrow}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <Icon />
                      <h3
                        className={`text-[14px] font-bold leading-[19px] ${
                          featured ? "text-white" : "text-[#07282C]"
                        }`}
                      >
                        {title}
                      </h3>
                    </div>
                  </div>

                  <p
                    className={`mt-2 text-[12px] leading-[17px] ${
                      featured ? "text-[#C9DADB]" : "text-[#51696B]"
                    }`}
                  >
                    {description}
                  </p>
                </div>

                {index < ARCHITECTURE_NODES.length - 1 && (
                  <div className="hidden items-center justify-center lg:flex">
                    <FlowArrowIcon />
                  </div>
                )}
              </div>
            ),
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-7 lg:grid-cols-3 lg:gap-6">
          {CAPABILITY_CARDS.map(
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
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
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
