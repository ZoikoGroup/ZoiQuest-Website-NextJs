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

const NEIGHBOURING_DOCS = [
  {
    eyebrow: "D1 · Developers",
    title: "API overview",
    description: "Authorization and scopes.",
    href: "/api-overview",
    image: "/images/webhooks/15.png",
    imageAlt:
      "Developer displays showing API endpoints, authorization code, and integration configuration",
  },
  {
    eyebrow: "D2 · Developers",
    title: "Integration catalog",
    description: "Connector status.",
    href: "/integrations",
    image: "/images/webhooks/16.png",
    imageAlt:
      "Engineers reviewing connector flow diagrams and integration status on a large screen",
  },
  {
    eyebrow: "D4 · Developers",
    title: "MCP & SDKs",
    description: "Protocol and governed tool use.",
    href: "/mcp-and-sdks",
    image: "/images/webhooks/17.png",
    imageAlt:
      "Developers collaborating with laptops during a technical session on SDKs and protocol tooling",
  },
  {
    eyebrow: "Security",
    title: "Data protection",
    description: "How event data is handled.",
    href: "/security/data-protection",
    image: "/images/webhooks/18.png",
    imageAlt:
      "Digital security shield graphic illustrating protected event data and encryption boundaries",
  },
] as const;

/** Section 12 — NEIGHBOURING DOCUMENTATION */
export default function WebhooksNeighbouringDocs() {
  return (
    <section
      id="neighbouring-documentation"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Related developer docs
          </p>

          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
            Neighbouring documentation
          </h2>

          <p className="mt-3 text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            Authorization, connectors, MCP and data boundaries each have their
            own page.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {NEIGHBOURING_DOCS.map(
            ({ eyebrow, title, description, href, image, imageAlt }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A3D44]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#0E7A72]">
                      {eyebrow}
                    </p>

                    <h3 className="mt-1.5 text-[15px] font-bold leading-[20px] text-[#07282C]">
                      {title}
                    </h3>

                    <p className="mt-1.5 text-[12px] leading-[18px] text-[#51696B]">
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
