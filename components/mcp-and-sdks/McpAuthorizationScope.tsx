import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ScopedTokensIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="5.5"
        cy="10.5"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="m7.35 8.65 5.4-5.4m0 0 1.5 1.5m-1.5-1.5-1.25-1.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UserConsentIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="6.25"
        cy="5.25"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M2.25 13c0-2.1 1.8-3.5 4-3.5s4 1.4 4 3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="m10.75 7.5 1.15 1.15 2.1-2.15"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TenantObjectChecksIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M3.25 13.25V3.5a1 1 0 0 1 1-1h4.5a1 1 0 0 1 1 1v9.75M9.75 6.5h2a1 1 0 0 1 1 1v5.75M2.25 13.25h11.5M5.75 5.5h1.5M5.75 8h1.5M5.75 10.5h1.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RevocationIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="m6 6 4 4m0-4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const AUTH_PRINCIPLES = [
  {
    title: "Scoped tokens",
    description:
      "Bound to one resource and audience, granting only the scopes a task needs.",
    Icon: ScopedTokensIcon,
  },
  {
    title: "User consent",
    description:
      "Before you agree, you'd see the recipient, its effects, its scopes, the data classes and how long access lasts.",
    Icon: UserConsentIcon,
  },
  {
    title: "Tenant & object checks",
    description:
      "Principal, tenant and object access are checked on the server for every call.",
    Icon: TenantObjectChecksIcon,
  },
  {
    title: "Revocation",
    description:
      "Grants can be withdrawn, and later calls are denied straight away.",
    Icon: RevocationIcon,
  },
] as const;

/** Section 07 — AUTHORIZATION & TENANT SCOPE (What the browser shows isn't what grants access) */
export default function McpAuthorizationScope() {
  return (
    <section
      id="authorization-tenant-scope"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,470fr)_minmax(0,660fr)] lg:gap-12">
          <div className="relative aspect-[470/540] w-full overflow-hidden rounded-[22px] bg-[#0A3D44]">
            <Image
              src="/images/mcp/13.png"
              alt="Developer inspecting code on a laptop at an overhead desk setup"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Authorization &amp; tenant scope
            </p>

            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              What the browser shows isn&apos;t
              <br />
              what grants access
            </h2>

            <p className="mt-4 max-w-[540px] text-[14.5px] leading-[23px] text-[#51696B] sm:text-[15.5px] sm:leading-[25px]">
              Authorization details will be documented once a scheme is deployed
              and verified. The design principles below won&apos;t change.
            </p>

            <div className="mt-7 flex w-full max-w-[580px] flex-col gap-5">
              {AUTH_PRINCIPLES.map(({ title, description, Icon }) => (
                <div key={title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EAF5F4]">
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                      {title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-[18px] text-[#51696B]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
