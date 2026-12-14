import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function UnknownIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#51696B]"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M6.4 6.2a1.7 1.7 0 1 1 2.75 1.35c-.6.45-1.15.8-1.15 1.55"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="8" cy="11.35" r="0.7" fill="currentColor" />
    </svg>
  );
}

function IncompleteIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#51696B]"
    >
      <circle
        cx="8"
        cy="8"
        r="6.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="2.5 2.5"
      />
    </svg>
  );
}

function PendingIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#51696B]"
    >
      <path
        d="M8 1.75v2.1M8 12.15v2.1M1.75 8h2.1M12.15 8h2.1M3.6 3.6l1.5 1.5M10.9 10.9l1.5 1.5M12.4 3.6l-1.5 1.5M5.1 10.9l-1.5 1.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function VerifiedScopeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="m5.5 8.1 1.65 1.65 3.35-3.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DisputedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#51696B]"
    >
      <path
        d="M8 13.75V7.5m0 0L4.75 4.25M8 7.5l3.25-3.25M4.75 6.75v-2.5h2.5M11.25 6.75v-2.5h-2.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WithdrawnIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#51696B]"
    >
      <path
        d="m4.75 4.75 6.5 6.5m0-6.5-6.5 6.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const STATUS_BADGES = [
  { label: "Unknown", Icon: UnknownIcon },
  { label: "Incomplete", Icon: IncompleteIcon },
  { label: "Pending", Icon: PendingIcon },
  { label: "Verified in scope", Icon: VerifiedScopeIcon },
  { label: "Disputed", Icon: DisputedIcon },
  { label: "Withdrawn", Icon: WithdrawnIcon },
];

/** Section 10 — EVIDENCE & LIMITATIONS (Every fact carries its status in words) */
export default function EvidenceLimitations() {
  return (
    <section
      id="evidence-limitations"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,560fr)_minmax(0,518fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Evidence &amp; limitations
            </p>

            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Every fact carries its status
              <br />
              in words
            </h2>

            <p className="mt-4 max-w-[520px] text-[14.5px] leading-[23px] text-[#51696B] sm:text-[15.5px] sm:leading-[25px]">
              Each claim is tied to a revision, a review owner, a scope and a
              date. Nothing is quietly marked &ldquo;verified&rdquo; by default,
              and no flag or colour means anything on its own.
            </p>

            <div className="mt-7 grid w-full max-w-[540px] grid-cols-1 gap-3.5 sm:grid-cols-3">
              {STATUS_BADGES.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 rounded-[12px] border border-[#E3ECEC] bg-white px-4 py-3.5 shadow-[0_2px_10px_rgba(7,40,44,0.03)]"
                >
                  <Icon />
                  <span className="text-[13px] font-bold leading-[18px] text-[#07282C]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[518/380] w-full overflow-hidden rounded-[22px] bg-[#0A3D44]">
            <Image
              src="/images/sub/19.png"
              alt="Operations specialist reviewing compliance and status records"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
