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

const DEVELOPER_DOC_CARDS = [
  {
    eyebrow: "01 · DEVELOPERS",
    title: "API overview",
    description: "General API access and authorization.",
    href: "/api-overview",
    image: "/images/mcp/19.png",
    imageAlt: "Developer reviewing API endpoints and code on a laptop",
  },
  {
    eyebrow: "02 · DEVELOPERS",
    title: "Integration catalog",
    description: "External connectors and their status.",
    href: "/integration-catalog",
    image: "/images/mcp/20.png",
    imageAlt: "Engineer inspecting connector status and code on a laptop",
  },
  {
    eyebrow: "03 · DEVELOPERS",
    title: "Webhooks",
    description: "Events, delivery and replay.",
    href: "/webhooks",
    image: "/images/mcp/21.png",
    imageAlt: "Laptop screen displaying event flow and system telemetry",
  },
  {
    eyebrow: "04 · SECURITY",
    title: "Tenant isolation",
    description: "Logical and rights boundaries.",
    href: "/tenant-isolation",
    image: "/images/mcp/22.png",
    imageAlt: "Team discussing tenant security and access boundaries",
  },
] as const;

/** Section 13 — RELATED DEVELOPER DOCS (Each topic has its own page) */
export default function McpRelatedDeveloperDocs() {
  return (
    <section
      id="related-developer-docs"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[660px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Related developer docs
          </p>
          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
            Each topic has its own page
          </h2>
          <p className="mt-3.5 text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            General API authorization, connectors and events live elsewhere.
            This page covers MCP and governed tool use.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {DEVELOPER_DOC_CARDS.map(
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
