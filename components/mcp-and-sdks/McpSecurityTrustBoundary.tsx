import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function PromptInjectionIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M8 2.5 13.75 12.5H2.25L8 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M8 6.25v3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="8" cy="11.2" r="0.7" fill="currentColor" />
    </svg>
  );
}

function ToolPoisoningIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M2.5 5.25V3.5a1 1 0 0 1 1-1h1.75m5.5 0h1.75a1 1 0 0 1 1 1v1.75m0 5.5v1.75a1 1 0 0 1-1 1h-1.75m-5.5 0H3.5a1 1 0 0 1-1-1v-1.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

function ConfusedDeputyIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M8 2.25 13 4.5v3.75c0 3.1-2.1 5.15-5 6.25-2.9-1.1-5-3.15-5-6.25V4.5l5-2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const TRUST_CARDS = [
  {
    title: "Prompt injection",
    description:
      "Tool results and retrieved content are treated as data, never as instructions that grant permission.",
    image: "/images/mcp/14.png",
    imageAlt: "Developer reviewing code and security prompts on a laptop",
    Icon: PromptInjectionIcon,
  },
  {
    title: "Tool poisoning & lookalikes",
    description:
      "Only signed, allowlisted tool definitions count. Unverified packages and servers are never recommended.",
    image: "/images/mcp/15.png",
    imageAlt: "Engineer inspecting tool definitions on a laptop screen",
    Icon: ToolPoisoningIcon,
  },
  {
    title: "Confused deputy & sandboxing",
    description:
      "The server acts only with the user's own rights. Local processes stay sandboxed, and sensitive changes need a person to confirm.",
    image: "/images/mcp/16.png",
    imageAlt: "Developers reviewing sandboxed execution boundaries on laptops",
    Icon: ConfusedDeputyIcon,
  },
] as const;

/** Section 08 — SECURITY & TRUST BOUNDARY (Model output is untrusted. Tools need real authority.) */
export default function McpSecurityTrustBoundary() {
  return (
    <section
      id="security-trust-boundary"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Security &amp; trust boundary
          </p>
          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[36px] lg:text-[38px]">
            Model output is untrusted. Tools need
            <br />
            real authority.
          </h2>
          <p className="mt-3.5 text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            These are design principles drawn from OWASP&apos;s MCP guidance.
            They aren&apos;t a certification of any implementation.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {TRUST_CARDS.map(({ title, description, image, imageAlt, Icon }) => (
            <article
              key={title}
              className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[20px] bg-[#062428] p-6 text-white shadow-[0_10px_28px_rgba(7,40,44,0.12)] sm:min-h-[420px]"
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(6, 36, 40, 0.12) 0%, rgba(6, 36, 40, 0.65) 52%, rgba(6, 36, 40, 0.94) 100%)",
                }}
              />

              <div className="relative z-10 flex flex-col items-start">
                <span className="flex size-9 items-center justify-center rounded-[10px] border border-white/15 bg-white/10 backdrop-blur-xs">
                  <Icon />
                </span>

                <h3 className="mt-4 text-[17px] font-bold leading-[22px] text-white">
                  {title}
                </h3>

                <p className="mt-2 text-[12.5px] leading-[19px] text-[#C9DADB]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
