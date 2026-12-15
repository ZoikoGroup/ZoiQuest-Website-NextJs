import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function KeyCreateIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="5.5"
        cy="8.5"
        r="2.75"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M8.1 6.65 13.5 3.5m0 0v2.25m0-2.25h-2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function OverlapLayersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m8 2.5 5.5 2.75L8 8 2.5 5.25 8 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m2.5 8.25 5.5 2.75 5.5-2.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m2.5 11.25 5.5 2.75 5.5-2.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RevokeCrossCircleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m6.25 6.25 3.5 3.5m0-3.5-3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ROTATION_STEPS = [
  {
    title: "1 · Create",
    description:
      "A new secret is generated and shown once to an authorized admin.",
    image: "/images/webhooks/7.png",
    imageAlt:
      "Security specialist inspecting key generation workflow and telemetry in a monitoring room",
    Icon: KeyCreateIcon,
  },
  {
    title: "2 · Overlap",
    description:
      "The old and new secrets are accepted together while you deploy.",
    image: "/images/webhooks/8.png",
    imageAlt:
      "Engineers collaborating across laptops to roll out overlapping signing keys without downtime",
    Icon: OverlapLayersIcon,
  },
  {
    title: "3 · Revoke",
    description:
      "The old secret is retired. Signatures made with it are rejected from then on.",
    image: "/images/webhooks/9.png",
    imageAlt:
      "Engineer documenting key retirement notes beside a laptop at a desk",
    Icon: RevokeCrossCircleIcon,
  },
] as const;

/** Section 06 — KEY ROTATION (Rotate signing secrets without downtime) */
export default function WebhooksKeyRotation() {
  return (
    <section
      id="key-rotation"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Key rotation
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Rotate signing secrets
              <br />
              without downtime
            </h2>
          </div>

          <p className="max-w-[450px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            This explains the general approach. Real secrets never appear in
            public pages, and the exact rotation policy will be published with
            the signing profile.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {ROTATION_STEPS.map(
            ({ title, description, image, imageAlt, Icon }) => (
              <article
                key={title}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A3D44]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <Icon />
                    <h3 className="text-[15.5px] font-bold leading-[20px] text-[#07282C]">
                      {title}
                    </h3>
                  </div>

                  <p className="mt-2 text-[12.5px] leading-[19px] text-[#51696B]">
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
