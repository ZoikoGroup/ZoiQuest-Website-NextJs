"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function CatalogueLogoIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="8"
        cy="4.25"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <circle
        cx="4.25"
        cy="11.5"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <circle
        cx="11.75"
        cy="11.5"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M7.15 5.6 5.1 10.1M8.85 5.6l2.05 4.5M5.75 11.5h4.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CatalogueWordmarkIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M3 3.75h10M8 3.75v9M6 12.75h4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CataloguePaletteIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25a5.75 5.75 0 0 0 0 11.5h1a1.5 1.5 0 0 0 0-3h-.75a1.25 1.25 0 0 1 0-2.5H10.5a3 3 0 0 0 3-3A3.25 3.25 0 0 0 8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="5.75" cy="6.5" r="0.85" fill="currentColor" />
      <circle cx="8.25" cy="5" r="0.85" fill="currentColor" />
      <circle cx="10.75" cy="6.25" r="0.85" fill="currentColor" />
    </svg>
  );
}

function CatalogueDescriptionsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M9.75 2.5H4.25A1.5 1.5 0 0 0 2.75 4v8A1.5 1.5 0 0 0 4.25 13.5h7.5a1.5 1.5 0 0 0 1.5-1.5V6l-3.5-3.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 7.5h5M5.5 10.25h3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CatalogueBiosIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="8"
        cy="5.25"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M3.5 13.25c0-2.1 2-3.5 4.5-3.5s4.5 1.4 4.5 3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CatalogueCameraIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 5.25A1.25 1.25 0 0 1 3.75 4h1.3l.9-1.25h4.1l.9 1.25h1.3A1.25 1.25 0 0 1 13.5 5.25v6.5A1.25 1.25 0 0 1 12.25 13h-8.5A1.25 1.25 0 0 1 2.5 11.75v-6.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

const CATALOGUE_ITEMS = [
  {
    title: "Logo pack",
    description: "Primary logo in light and dark versions.",
    badge: "Being prepared",
    badgeStyle: "border-[#EFE0B5] bg-[#FDF6E2] text-[#9B6B14]",
    image: "/images/press/1.png",
    imageAlt: "Designers sketching logo concepts and brand notes at a table",
    Icon: CatalogueLogoIcon,
  },
  {
    title: "Wordmark variants",
    description: "Horizontal, stacked and single-colour.",
    badge: "Being prepared",
    badgeStyle: "border-[#EFE0B5] bg-[#FDF6E2] text-[#9B6B14]",
    image: "/images/press/2.png",
    imageAlt:
      "Tablet and layout sheets showing brand diagram and wordmark options",
    Icon: CatalogueWordmarkIcon,
  },
  {
    title: "Colours & type",
    description: "Brand colours and typography.",
    badge: "Shown below",
    badgeStyle: "border-[#B8E6E1] bg-[#E8F8F6] text-[#0E7A72]",
    image: "/images/press/3.png",
    imageAlt: "Design team comparing colour swatches and print cards",
    Icon: CataloguePaletteIcon,
  },
  {
    title: "Approved descriptions",
    description: "Short and long company descriptions.",
    badge: "In review",
    badgeStyle: "border-[#EFE0B5] bg-[#FDF6E2] text-[#9B6B14]",
    image: "/images/press/4.png",
    imageAlt: "Reviewers marking up approved copy and layout sheets on a desk",
    Icon: CatalogueDescriptionsIcon,
  },
  {
    title: "Executive bios",
    description: "Names, roles and photos, with consent.",
    badge: "Not yet available",
    badgeStyle: "border-[#E3ECEC] bg-[#F3F7F7] text-[#6B8284]",
    image: "/images/press/5.png",
    imageAlt: "Executive portrait standing in a modern office with a notebook",
    Icon: CatalogueBiosIcon,
  },
  {
    title: "Photography",
    description: "Approved office and product photos.",
    badge: "Not yet available",
    badgeStyle: "border-[#E3ECEC] bg-[#F3F7F7] text-[#6B8284]",
    image: "/images/press/6.png",
    imageAlt: "Team arranging approved photography contact sheets on a table",
    Icon: CatalogueCameraIcon,
  },
] as const;

function ClearSpaceIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M3 5.25V3h2.25M10.75 3H13v2.25M13 10.75V13h-2.25M5.25 13H3v-2.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MinWidthRulerIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m10.5 2.5 3 3-7.75 7.75-3-3L10.5 2.5ZM8.5 4.5l1.25 1.25M6.25 6.75l1.25 1.25M4 9l1.25 1.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoCircleSmallIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 7.25v3.5M8 5.25h.01"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CrossSmallIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#B85435]"
    >
      <path
        d="m4.5 4.5 7 7M11.5 4.5l-7 7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const LOGO_MISUSE_ITEMS = [
  {
    caption: "Don\u2019t stretch",
    renderSample: () => (
      <span className="inline-block scale-x-125 scale-y-75 font-extrabold tracking-[-0.03em] text-[#0A4E54]">
        ZoiQuest<sup className="ml-0.5 text-[9px] font-bold">TM</sup>
      </span>
    ),
  },
  {
    caption: "Don\u2019t recolour",
    renderSample: () => (
      <span className="font-extrabold tracking-[-0.03em] text-[#D96B27]">
        ZoiQuest<sup className="ml-0.5 text-[9px] font-bold">TM</sup>
      </span>
    ),
  },
  {
    caption: "Don\u2019t add effects",
    renderSample: () => (
      <span
        className="font-extrabold tracking-[-0.03em] text-[#0A4E54]"
        style={{
          textShadow: "2px 2px 0px rgba(0, 200, 184, 0.55)",
        }}
      >
        ZoiQuest<sup className="ml-0.5 text-[9px] font-bold">TM</sup>
      </span>
    ),
  },
  {
    caption: "Don\u2019t rotate",
    renderSample: () => (
      <span className="inline-block -rotate-12 font-extrabold tracking-[-0.03em] text-[#0A4E54]">
        ZoiQuest<sup className="ml-0.5 text-[9px] font-bold">TM</sup>
      </span>
    ),
  },
  {
    caption: "Don\u2019t crowd it",
    renderSample: () => (
      <span className="inline-flex items-center rounded-[6px] border-4 border-[#FBE9B8] bg-[#FFFDF7] px-2.5 py-1.5 font-extrabold tracking-[-0.03em] text-[#0A4E54]">
        ZoiQuest<sup className="ml-0.5 text-[9px] font-bold">TM</sup>
      </span>
    ),
  },
  {
    caption: "Don\u2019t change the font",
    renderSample: () => (
      <span className="font-serif font-semibold tracking-[-0.02em] text-[#0A4E54]">
        ZoiQuest<sup className="ml-0.5 font-sans text-[9px] font-bold">TM</sup>
      </span>
    ),
  },
] as const;

const BRAND_SWATCHES = [
  {
    name: "Deep teal",
    hex: "#07282C",
    swatchBg: "#07282C",
    usage: "Dark sections and footer",
  },
  {
    name: "Brand teal",
    hex: "#10535A",
    swatchBg: "#10535A",
    usage: "Logo, buttons and links",
  },
  {
    name: "Accent aqua",
    hex: "#00C8B8",
    swatchBg: "#00C8B8",
    usage: "Highlights on dark backgrounds",
  },
  {
    name: "Eyebrow teal",
    hex: "#0E7A72",
    swatchBg: "#0E7A72",
    usage: "Labels and small accents",
  },
  {
    name: "Ink",
    hex: "#0C2630",
    swatchBg: "#0C2630",
    usage: "Headings and body text",
  },
  {
    name: "Mist",
    hex: "#F4F8F9",
    swatchBg: "#F4F8F9",
    usage: "Light section backgrounds",
  },
] as const;

const TYPE_SCALE_ROWS = [
  {
    role: "Heading 1",
    spec: "72px · Extrabold",
    sampleClass:
      "text-[34px] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#07282C] sm:text-[42px]",
    sampleText: "Search, explained.",
  },
  {
    role: "Heading 2",
    spec: "48px · Bold",
    sampleClass:
      "text-[26px] font-bold leading-[1.15] tracking-[-0.03em] text-[#07282C] sm:text-[32px]",
    sampleText: "Evidence before claims",
  },
  {
    role: "Card title",
    spec: "18px · Bold",
    sampleClass: "text-[16px] font-bold leading-[22px] text-[#07282C]",
    sampleText: "Clear answers people can check",
  },
  {
    role: "Body",
    spec: "16–18px · Regular",
    sampleClass: "text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14px]",
    sampleText:
      "ZoiQuest helps teams understand search and AI visibility with sources, dates and honest limits.",
  },
] as const;

const EXECUTIVE_BIOS = [
  {
    name: "Maya Raman",
    role: "Chief Executive Officer",
    bio: "Maya leads ZoiQuest\u2019s strategy and partnerships. She previously spent twelve years building search and discovery products for global publishers.",
    image: "/images/press/7.png",
    imageAlt: "Portrait of Maya Raman, Chief Executive Officer",
  },
  {
    name: "Daniel Okafor",
    role: "Chief Technology Officer",
    bio: "Daniel oversees engineering, data infrastructure and security before ZoiQuest. He led platform teams at a large cloud data company.",
    image: "/images/press/8.png",
    imageAlt: "Portrait of Daniel Okafor, Chief Technology Officer",
  },
  {
    name: "Elena Fischer",
    role: "Head of Research",
    bio: "Elena runs ZoiQuest\u2019s research programme on search and AI visibility. She has a PhD in information retrieval and publishes on measurement methods.",
    image: "/images/press/9.png",
    imageAlt: "Portrait of Elena Fischer, Head of Research",
  },
] as const;

function CopyPlaceholderIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#8FA9AC]"
    >
      <rect
        x="5.25"
        y="2.75"
        width="8"
        height="8"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M10.75 10.75v2a1.25 1.25 0 0 1-1.25 1.25h-5.5A1.25 1.25 0 0 1 2.75 12.75v-5.5A1.25 1.25 0 0 1 4 6h1.25"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SafeFileCheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M9.75 2.5H4.25A1.5 1.5 0 0 0 2.75 4v8A1.5 1.5 0 0 0 4.25 13.5h7.5a1.5 1.5 0 0 0 1.5-1.5V6l-3.5-3.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m5.75 9.25 1.25 1.25 2.75-2.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SafeShieldIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25 13 4.5v4.25c0 2.9-2.1 5.1-5 5.75-2.9-.65-5-2.85-5-5.75V4.5L8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SafeVersionClockIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 4.75V8l2.25 1.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SAFE_DOWNLOAD_CHECKS = [
  { label: "File type and integrity checked", Icon: SafeFileCheckIcon },
  { label: "Scanned for malware", Icon: SafeShieldIcon },
  { label: "Version and date on every file", Icon: SafeVersionClockIcon },
] as const;

const YOU_MAY_ITEMS = [
  "Use the logo to refer to ZoiQuest",
  "Quote approved descriptions word for word",
  "Use approved photos with the stated credit",
] as const;

const PLEASE_DONT_ITEMS = [
  "Alter photos of people",
  "Suggest ZoiQuest endorses you or your product",
  "Use the logo in your own product or ads",
] as const;

function BrandPermissionsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#7BD5CE]"
    >
      <path
        d="M2.5 8.75V3.5h5.25l5.75 5.75a1.5 1.5 0 0 1 0 2.12l-3.13 3.13a1.5 1.5 0 0 1-2.12 0L2.5 8.75Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="5.75" cy="6.75" r="0.9" fill="currentColor" />
    </svg>
  );
}

function PressEnquiriesIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#7BD5CE]"
    >
      <path
        d="M3.5 4.25h7.5a1.25 1.25 0 0 1 1.25 1.25v6.5a1.25 1.25 0 0 1-1.25 1.25H4.75A1.25 1.25 0 0 1 3.5 12v-7.75Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M5.75 7h4.25M5.75 9.5h3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowRightSmallIcon() {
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

const COMPANY_PAGES = [
  {
    eyebrow: "Company",
    title: "Newsroom",
    description: "Official announcements.",
    href: "/newsroom",
  },
  {
    eyebrow: "Company",
    title: "About ZoiQuest",
    description: "Who we are.",
    href: "/about",
  },
  {
    eyebrow: "Company",
    title: "Contact us",
    description: "Every way to reach us.",
    href: "/contact",
  },
  {
    eyebrow: "Company",
    title: "Careers",
    description: "Work with us.",
    href: "/careers",
  },
] as const;

function FaqChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`size-4 shrink-0 text-[#51696B] transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path
        d="m3.5 6 4.5 4.5L12.5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const PRESS_FAQ_ITEMS = [
  {
    question: "Which logo is official?",
    answer:
      "The latest version marked approved in the brand kit. Older versions are clearly labelled as replaced.",
  },
  {
    question: "Can I change the logo\u2019s colour or shape?",
    answer:
      "No. Use the approved light or dark logo files as supplied without stretching, rotating, recolouring, or adding visual effects.",
  },
  {
    question: "May I use executive headshots?",
    answer:
      "Headshots and bios are published only with each person\u2019s explicit consent and approved wording once that section is marked available.",
  },
  {
    question: "Are the downloads safe?",
    answer:
      "Every released archive or asset file is checked for file integrity, scanned for malware, and tagged with its version number and date before availability.",
  },
  {
    question: "How do I request another format?",
    answer:
      "Contact the brand team directly with your intended context, deadline, and required format so they can review whether an approved file can be provided.",
  },
  {
    question: "Can I say we\u2019re a ZoiQuest partner?",
    answer:
      "Only if there is a confirmed partnership agreement and explicit permission to state that relationship; do not imply endorsement or partnership otherwise.",
  },
] as const;

export default function PressBrandResourcesSections() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 1. Resource catalogue — Everything in the brand kit (White section) */}
      <section
        id="resources"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Resource catalogue
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Everything in the brand kit
              </h2>
            </div>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Each resource shows its real status. Download buttons appear only
              for approved, checked files.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
            {CATALOGUE_ITEMS.map(
              ({
                title,
                description,
                badge,
                badgeStyle,
                image,
                imageAlt,
                Icon,
              }) => (
                <article
                  key={title}
                  className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF4F4]">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <Icon />
                        <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                          {title}
                        </h3>
                      </div>

                      <p className="mt-1.5 text-[12px] leading-[18px] text-[#51696B]">
                        {description}
                      </p>
                    </div>

                    <div className="mt-4">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold leading-[14px] ${badgeStyle}`}
                      >
                        {badge}
                      </span>
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 2. Official logo — The ZoiQuest logo (Soft tint #F5F9F9 section) */}
      <section
        id="official-logo"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Official logo
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                The ZoiQuest logo
              </h2>
            </div>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Use the version that contrasts best with its background. Keep
              clear space around it equal to the height of the &ldquo;Z&rdquo;.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-2">
            <div className="flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_6px_24px_rgba(7,40,44,0.04)]">
              <div className="flex min-h-[210px] items-center justify-center p-8">
                <div className="rounded-[12px] border border-dashed border-[#B9DFDC] px-8 py-5">
                  <span className="text-[32px] font-extrabold leading-none tracking-[-0.03em] text-[#10535A] sm:text-[36px]">
                    ZoiQuest
                    <sup className="ml-0.5 text-[10px] font-bold align-super">
                      TM
                    </sup>
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#EDF3F3] px-6 py-4 text-[11.5px]">
                <span className="font-bold text-[#07282C]">
                  On light backgrounds
                </span>
                <span className="font-mono text-[#7A9193]">Teal #10535A</span>
              </div>
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#0A373D] bg-[#062428] text-white shadow-[0_12px_30px_rgba(7,40,44,0.12)]">
              <div className="flex min-h-[210px] items-center justify-center p-8">
                <div className="rounded-[12px] border border-dashed border-white/25 px-8 py-5">
                  <span className="text-[32px] font-extrabold leading-none tracking-[-0.03em] text-white sm:text-[36px]">
                    ZoiQuest
                    <sup className="ml-0.5 text-[10px] font-bold align-super">
                      TM
                    </sup>
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 text-[11.5px]">
                <span className="font-bold text-white">
                  On dark backgrounds
                </span>
                <span className="font-mono text-[#8FA9AC]">White #FFFFFF</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 text-[11.5px] text-[#6B8284]">
            <div className="flex items-center gap-2">
              <ClearSpaceIcon />
              <span>
                Clear space: height of the &ldquo;Z&rdquo; on all sides
              </span>
            </div>

            <div className="flex items-center gap-2">
              <MinWidthRulerIcon />
              <span>
                Minimum width:{" "}
                <strong className="font-mono font-bold text-[#07282C]">
                  [MIN WIDTH]
                </strong>{" "}
                on screen
              </span>
            </div>

            <div className="flex items-center gap-2">
              <InfoCircleSmallIcon />
              <span>
                Dashed lines show clear space; they aren&apos;t part of the logo
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Logo misuse — Six things not to do with the logo (White section) */}
      <section
        id="logo-misuse"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Logo misuse
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Six things not to do with the logo
            </h2>

            <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              Altered logos confuse readers and can look like a different
              company.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
            {LOGO_MISUSE_ITEMS.map(({ caption, renderSample }) => (
              <article
                key={caption}
                className="flex flex-col overflow-hidden rounded-[16px] border border-[#F3D8CE] bg-white shadow-[0_3px_14px_rgba(184,84,53,0.03)]"
              >
                <div className="flex h-[132px] items-center justify-center px-6 text-[24px]">
                  {renderSample()}
                </div>

                <div className="flex items-center gap-2 border-t border-[#F7E5DF] bg-[#FFFDFC] px-4 py-3 text-[11.5px] font-medium text-[#6B8284]">
                  <CrossSmallIcon />
                  <span>{caption}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Colours & Typography — The brand palette + Manrope, set tight and clear (Soft tint #F5F9F9 section) */}
      <section
        id="brand-colours-typography"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          {/* Colours sub-block */}
          <div>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Colours
                </p>

                <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                  The brand palette
                </h2>
              </div>

              <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
                Deep teals with a bright aqua accent. Pair text and backgrounds
                so contrast meets WCAG 2.2 AA.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {BRAND_SWATCHES.map(({ name, hex, swatchBg, usage }) => (
                <article
                  key={name}
                  className="flex flex-col overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white shadow-[0_3px_14px_rgba(7,40,44,0.03)]"
                >
                  <div
                    className="h-[92px] w-full border-b border-[#EDF3F3]"
                    style={{ backgroundColor: swatchBg }}
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-[13px] font-bold leading-[18px] text-[#07282C]">
                      {name}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10.5px] font-semibold leading-[15px] text-[#0E7A72]">
                      {hex}
                    </p>
                    <p className="mt-2 text-[11px] leading-[16px] text-[#6B8284]">
                      {usage}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Typography sub-block */}
          <div className="mt-14 border-t border-[#E3ECEC] pt-14 lg:mt-16 lg:pt-16">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,360fr)_minmax(0,740fr)] lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Typography
                </p>

                <h2 className="mt-2 text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[36px]">
                  Manrope, set tight
                  <br />
                  and clear
                </h2>

                <p className="mt-3 max-w-[330px] text-[12.5px] leading-[19px] text-[#51696B] sm:text-[13.5px]">
                  A single sans-serif family for headings and text. Headings use
                  tight letter spacing; body text stays relaxed and readable.
                </p>

                <p className="mt-6 text-[44px] font-extrabold leading-none tracking-[-0.03em] text-[#10535A] sm:text-[52px]">
                  Aa
                </p>

                <span className="mt-3 inline-flex items-center rounded-full border border-[#EFE0B5] bg-[#FDF6E2] px-3 py-1 text-[10px] font-semibold leading-[14px] text-[#9B6B14]">
                  Typeface to be confirmed
                </span>
              </div>

              <div className="divide-y divide-[#E3ECEC] border-t border-[#E3ECEC]">
                {TYPE_SCALE_ROWS.map(
                  ({ role, spec, sampleClass, sampleText }) => (
                    <div
                      key={role}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[160px_minmax(0,1fr)] sm:items-center sm:gap-6"
                    >
                      <div>
                        <p className="text-[11px] font-bold leading-[15px] text-[#07282C]">
                          {role}
                        </p>
                        <p className="font-mono text-[10px] leading-[14px] text-[#7A9193]">
                          {spec}
                        </p>
                      </div>

                      <p className={sampleClass}>{sampleText}</p>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Leadership — Executive bios and headshots (White section) */}
      <section
        id="leadership"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Leadership
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Executive bios and
                <br />
                headshots
              </h2>
            </div>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Names, photos and bios appear only with each person&apos;s written
              consent and approved wording.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-10 lg:gap-6">
            {EXECUTIVE_BIOS.map(({ name, role, bio, image, imageAlt }) => (
              <article
                key={name}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
              >
                <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#EEF4F4]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 33vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-[15px] font-bold leading-[20px] text-[#07282C]">
                      {name}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-semibold leading-[16px] text-[#0E7A72]">
                      {role}
                    </p>
                    <p className="mt-2.5 text-[12px] leading-[18px] text-[#51696B]">
                      {bio}
                    </p>
                  </div>

                  <div className="mt-4">
                    <span className="inline-flex items-center rounded-full border border-[#E3ECEC] bg-[#F5F9F9] px-2.5 py-0.5 text-[9.5px] font-medium leading-[14px] text-[#6B8284]">
                      Shown only with consent
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Approved descriptions — How to describe ZoiQuest (Dark #062428 section) */}
      <section
        id="approved-descriptions"
        className="w-full bg-[#062428] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / Approved descriptions
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
                How to describe ZoiQuest
              </h2>
            </div>

            <p className="max-w-[445px] text-[13px] leading-[20px] text-[#9EB7B9] sm:text-[14px] sm:leading-[22px]">
              Use these exact wording blocks once approved. They&apos;re being
              reviewed by legal and brand before final approval.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-2 lg:gap-6">
            <article className="rounded-[16px] border border-white/10 bg-[#0A2E33] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-[12px] font-bold leading-[18px] text-white">
                  Short [25 words]
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[10.5px] text-[#8FA9AC]">
                  <CopyPlaceholderIcon />
                  <span>Copy (after approval)</span>
                </span>
              </div>

              <p className="mt-3 text-[12px] leading-[19px] text-[#CBE3E4]">
                ZoiQuest is a search and AI visibility intelligence platform
                that helps teams understand how they appear in search and AI
                answers, with evidence and honest limits.
              </p>
            </article>

            <article className="rounded-[16px] border border-white/10 bg-[#0A2E33] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-[12px] font-bold leading-[18px] text-white">
                  Long [60 words]
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[10.5px] text-[#8FA9AC]">
                  <CopyPlaceholderIcon />
                  <span>Copy (after approval)</span>
                </span>
              </div>

              <p className="mt-3 font-mono text-[11.5px] leading-[19px] text-[#9EB7B9]">
                [Approved long description. Covers what ZoiQuest does, who
                it&apos;s for and where it&apos;s based, with no unverified
                claims about customers, scale or results. Published only after
                legal and brand review.]
              </p>
            </article>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[11px] text-[#8FA9AC]">
            <InfoCircleSmallIcon />
            <span>
              Draft wording, in review. Please don&apos;t publish until
              it&apos;s marked approved.
            </span>
          </div>
        </div>
      </section>

      {/* 7. Photography & Safe downloads — Approved images + Checked files, clear versions (White section) */}
      <section
        id="photography-and-downloads"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          {/* Approved images sub-block */}
          <div>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Photography
                </p>

                <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                  Approved images
                </h2>
              </div>

              <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
                Each photo will list its photographer credit and usage terms.
                Product screenshots use sample data only.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[18px] bg-[#EEF4F4] shadow-[0_8px_24px_rgba(7,40,44,0.06)] lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
                <Image
                  src="/images/press/10.png"
                  alt="Designer reviewing interface layout cards and colour blocks at a desk"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#EEF4F4] shadow-[0_6px_20px_rgba(7,40,44,0.05)]">
                  <Image
                    src="/images/press/11.png"
                    alt="Designer sketching wireframe notes over printed screen layouts"
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#EEF4F4] shadow-[0_6px_20px_rgba(7,40,44,0.05)]">
                  <Image
                    src="/images/press/15.png"
                    alt="Team members reviewing colour wheel and sample cards together"
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-[#EEF4F4] shadow-[0_6px_20px_rgba(7,40,44,0.05)] sm:col-span-2">
                  <Image
                    src="/images/press/13.png"
                    alt="Close-up of a pencil pointing to mobile screen layout cards"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Safe downloads sub-block */}
          <div className="mt-14 border-t border-[#E3ECEC] pt-14 lg:mt-16 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,450fr)_minmax(0,650fr)] lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Safe downloads
                </p>

                <h2 className="mt-2 text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[36px]">
                  Checked files, clear
                  <br />
                  versions
                </h2>

                <p className="mt-3 max-w-[410px] text-[12.5px] leading-[19px] text-[#51696B] sm:text-[13.5px]">
                  Every file is checked before it&apos;s offered, and old
                  versions are marked so you always use the current logo.
                </p>

                <ul className="mt-6 space-y-3">
                  {SAFE_DOWNLOAD_CHECKS.map(({ label, Icon }) => (
                    <li key={label} className="flex items-center gap-2.5">
                      <Icon />
                      <span className="text-[12.5px] font-medium leading-[18px] text-[#4A6366]">
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 shadow-[0_10px_30px_rgba(7,40,44,0.05)]">
                <p className="text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#7A9193]">
                  Brand kit versions
                </p>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[11.5px]">
                    <thead>
                      <tr className="border-b border-[#EDF3F3] text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#7A9193]">
                        <th className="pb-2.5 pr-4">Version</th>
                        <th className="pb-2.5 pr-4">Change</th>
                        <th className="pb-2.5 pr-4">Date</th>
                        <th className="pb-2.5 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-[#EDF3F3]">
                        <td className="py-3.5 pr-4 font-mono font-bold text-[#07282C]">
                          v1.0
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-[#51696B]">
                          Initial brand kit
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-[#6B8284]">
                          12/12/2026
                        </td>
                        <td className="py-3.5 text-right">
                          <span className="inline-flex items-center rounded-full border border-[#EFE0B5] bg-[#FDF6E2] px-2.5 py-0.5 text-[9.5px] font-semibold text-[#9B6B14]">
                            In review
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="flex h-[38px] w-full cursor-not-allowed items-center justify-center rounded-[8px] bg-[#EEF3F4] px-4 text-[11.5px] font-semibold text-[#8FA9AC]"
                  >
                    Download brand kit (not yet available)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Usage permissions — Using our brand fairly (Soft tint #F5F9F9 section) */}
      <section
        id="usage-rules"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,635fr)_minmax(0,465fr)] lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Usage permissions
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Using our brand fairly
              </h2>

              <p className="mt-3 max-w-[540px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                General guidance while the full brand terms are finalized. For
                anything not covered, ask the brand team first.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[16px] border border-[#CBE8E4] bg-white p-5 shadow-[0_3px_12px_rgba(7,40,44,0.03)]">
                  <div className="flex items-center gap-2 text-[12.5px] font-bold text-[#0E7A72]">
                    <SafeFileCheckIcon />
                    <span>You may</span>
                  </div>

                  <ul className="mt-3.5 space-y-2.5 text-[11.5px] leading-[17px] text-[#51696B]">
                    {YOU_MAY_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-0.5 font-bold text-[#0E7A72]">
                          &check;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[16px] border border-[#F3D8CE] bg-white p-5 shadow-[0_3px_12px_rgba(7,40,44,0.03)]">
                  <div className="flex items-center gap-2 text-[12.5px] font-bold text-[#B85435]">
                    <CrossSmallIcon />
                    <span>Please don&apos;t</span>
                  </div>

                  <ul className="mt-3.5 space-y-2.5 text-[11.5px] leading-[17px] text-[#51696B]">
                    {PLEASE_DONT_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-0.5 font-bold text-[#B85435]">
                          &times;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="relative aspect-[465/410] w-full overflow-hidden rounded-[22px] bg-[#EEF4F4] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/press/14.png"
                alt="People reviewing brand permission notes on a tablet and laptop"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Need to check first? — Ask the brand and press team (White section with rounded dark #062428 card) */}
      <section
        id="ask-brand-team"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="rounded-[24px] bg-[#062428] px-6 py-10 text-white shadow-[0_14px_36px_rgba(7,40,44,0.12)] sm:rounded-[28px] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,500fr)_minmax(0,540fr)] lg:gap-12">
              <div>
                <p className="text-[12px] font-semibold leading-[16px] tracking-[0.01em] text-[#7BD5CE]">
                  / Need to check first?
                </p>

                <h2 className="mt-2.5 text-[30px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[36px] lg:text-[40px]">
                  Ask the brand and press team
                </h2>

                <p className="mt-3.5 max-w-[440px] text-[12.5px] leading-[19px] text-[#9EB7B9] sm:text-[13px] sm:leading-[20px]">
                  For another file format, permission for a specific use or an
                  interview request, contact us directly.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3.5 rounded-[12px] border border-white/10 bg-[#0B2F34] px-4 py-3.5">
                  <BrandPermissionsIcon />
                  <div>
                    <h3 className="text-[13px] font-bold leading-[18px] text-white">
                      Brand permissions
                    </h3>
                    <p className="mt-0.5 text-[11.5px] leading-[16px] text-[#8FA9AC]">
                      <span className="font-mono font-semibold text-[#CBE3E4]">
                        [BRAND EMAIL]
                      </span>{" "}
                      being confirmed
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-[12px] border border-white/10 bg-[#0B2F34] px-4 py-3.5">
                  <PressEnquiriesIcon />
                  <div>
                    <h3 className="text-[13px] font-bold leading-[18px] text-white">
                      Press enquiries
                    </h3>
                    <p className="mt-0.5 text-[11.5px] leading-[16px] text-[#8FA9AC]">
                      <span className="font-mono font-semibold text-[#CBE3E4]">
                        [PRESS EMAIL]
                      </span>{" "}
                      being confirmed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. More from ZoiQuest — Company pages (Soft tint #F5F9F9 section) */}
      <section
        id="company-pages"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / More from ZoiQuest
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Company pages
            </h2>

            <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              News, background and ways to get in touch.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
            {COMPANY_PAGES.map(({ eyebrow, title, description, href }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col justify-between rounded-[18px] border border-[#E3ECEC] bg-white p-5 shadow-[0_4px_20px_rgba(7,40,44,0.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
              >
                <div>
                  <p className="text-[9.5px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#0E7A72]">
                    {eyebrow}
                  </p>
                  <h3 className="mt-1.5 text-[15px] font-bold leading-[20px] text-[#07282C]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-[18px] text-[#51696B]">
                    {description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold leading-[16px] text-[#0E7A72]">
                  <span>Visit</span>
                  <ArrowRightSmallIcon />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Brand questions — Frequently asked (White section) */}
      <section
        id="press-faq"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[780px]">
            <div className="text-center">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Brand questions
              </p>

              <h2 className="mt-2 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
                Frequently asked
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
              {PRESS_FAQ_ITEMS.map(({ question, answer }, index) => {
                const isOpen = openFaqIndex === index;

                return (
                  <div key={question} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="text-[15px] font-bold leading-[22px] text-[#07282C] sm:text-[16px]">
                        {question}
                      </span>
                      <FaqChevronIcon open={isOpen} />
                    </button>

                    {isOpen && (
                      <p className="mt-3 max-w-[700px] pr-6 text-[13px] leading-[20px] text-[#51696B] sm:text-[13.5px]">
                        {answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
