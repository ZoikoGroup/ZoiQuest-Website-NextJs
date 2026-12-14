import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ProcessorIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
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

function SubprocessorIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 1.75 13 3.8v3.9c0 3.25-2.15 5.45-5 6.55-2.85-1.1-5-3.3-5-6.55V3.8l5-2.05Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="m5.8 8.1 1.5 1.5 3-3.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SupplierIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 1.75 13.25 4.8v6.4L8 14.25 2.75 11.2V4.8L8 1.75Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="m2.95 4.95L8 7.9l5.05-2.95M8 7.9v6.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExternalSourceIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <ellipse
        cx="8"
        cy="8"
        rx="2.75"
        ry="6.25"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M1.95 6h12.1M1.95 10h12.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ROLE_CARDS = [
  {
    title: "Processor",
    description:
      "Processes personal data on a customer's behalf, where the law defines that role.",
    image: "/images/sub/3.png",
    imageAlt: "Processor hardware inside a motherboard socket",
    Icon: ProcessorIcon,
  },
  {
    title: "Subprocessor",
    description:
      "Processes personal data on the processor's behalf, for a specific arrangement.",
    image: "/images/sub/4.png",
    imageAlt: "Close-up of a circuit processor with gold pins",
    Icon: SubprocessorIcon,
  },
  {
    title: "Supplier or vendor",
    description:
      "Any contracted provider. It may never touch personal data at all.",
    image: "/images/sub/5.png",
    imageAlt: "Laptops arranged on a table for supplier review",
    Icon: SupplierIcon,
  },
  {
    title: "External data source",
    description:
      "Supplies reference data. Its licence is covered on Data Rights & Licensing.",
    image: "/images/sub/6.png",
    imageAlt: "Analysts reviewing charts and data monitors",
    Icon: ExternalSourceIcon,
  },
];

/** Section 02 — DEFINITIONS (Not every supplier is a subprocessor) */
export default function RoleDefinitions() {
  return (
    <section
      id="supplier-categories"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Definitions
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Not every supplier is a subprocessor
            </h2>
          </div>

          <p className="max-w-[440px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            A provider&apos;s role depends on the data it touches and the
            relationship, not just on its name. Each role is classified by
            privacy and vendor counsel before it&apos;s published.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {ROLE_CARDS.map(({ title, description, image, imageAlt, Icon }) => (
            <article
              key={title}
              className="flex flex-col overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A3D44]">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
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
          ))}
        </div>
      </div>
    </section>
  );
}
