import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function TopicSalesIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.25"
        y="4.5"
        width="11.5"
        height="8.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M5.75 4.5V3.25A1.25 1.25 0 0 1 7 2h2a1.25 1.25 0 0 1 1.25 1.25V4.5M2.25 8h11.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TopicSupportIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="8" r="2.25" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m4.1 4.1 2.3 2.3M11.9 4.1 9.6 6.4M4.1 11.9l2.3-2.3M11.9 11.9 9.6 9.6"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TopicPartnershipsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 6.5 5.5 4l3 2 3-2 2 2.5-3 3-2-1.25L6.5 9.5l-4-3Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m5.5 9.5 2 2 2-1.5 2 1.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TopicPressIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M3.5 3h7a1.5 1.5 0 0 1 1.5 1.5V12a1 1 0 0 0 1 1H4.5A1.5 1.5 0 0 1 3 11.5v-8A.5.5 0 0 1 3.5 3Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 6H9.5M5.5 8.5H9.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TopicSecurityIcon() {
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
      <circle
        cx="8"
        cy="8.25"
        r="1.25"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function TopicPrivacyIcon() {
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
        d="M5.5 8.5h5M5.5 11h3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TopicAccessibilityIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="8"
        cy="3.5"
        r="1.25"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M4.25 6h7.5M8 6v3.25m0 0-2 4m2-4 2 4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TopicCareersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.75 13.25V4.5a1 1 0 0 1 1-1h4.5v9.75M8.25 6.75h4a1 1 0 0 1 1 1v5.5M5.25 6.25h1M5.25 8.75h1M10.25 9.25h1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MESSAGE_TOPICS = [
  {
    title: "Sales & demos",
    description: "Plans, pricing questions and live demos.",
    image: "/images/contact-us/2.png",
    imageAlt:
      "Sales and product specialists collaborating around a planning board",
    Icon: TopicSalesIcon,
  },
  {
    title: "Customer support",
    description: "Help with your account or the product.",
    image: "/images/contact-us/3.png",
    imageAlt:
      "Support specialist wearing a headset assisting a customer at a desk",
    Icon: TopicSupportIcon,
  },
  {
    title: "Partnerships",
    description: "Agencies, resellers and technology partners.",
    image: "/images/contact-us/4.png",
    imageAlt:
      "Partners gathered around a table with hands together in agreement",
    Icon: TopicPartnershipsIcon,
  },
  {
    title: "Press & media",
    description: "Interviews, statements and media resources.",
    image: "/images/contact-us/5.png",
    imageAlt:
      "Camera operator and reporters conducting a media interview outdoors",
    Icon: TopicPressIcon,
  },
  {
    title: "Security disclosure",
    description: "Report a vulnerability responsibly.",
    image: "/images/contact-us/6.png",
    imageAlt:
      "Security engineers reviewing printed notes in front of monitoring screens",
    Icon: TopicSecurityIcon,
  },
  {
    title: "Privacy requests",
    description: "Access, correct or delete your data.",
    image: "/images/contact-us/7.png",
    imageAlt:
      "Privacy check showing a laptop keyboard and mobile authentication screen",
    Icon: TopicPrivacyIcon,
  },
  {
    title: "Accessibility",
    description: "Help using the site, or alternative formats.",
    image: "/images/contact-us/8.png",
    imageAlt:
      "Team member seated in a wheelchair working with a laptop at a table",
    Icon: TopicAccessibilityIcon,
  },
  {
    title: "Careers & general",
    description: "Jobs and anything else.",
    image: "/images/contact-us/9.png",
    imageAlt: "Colleagues standing together in an office hallway",
    Icon: TopicCareersIcon,
  },
] as const;

const INCLUDE_ITEMS = [
  "Your name and work email",
  "Your company, if relevant",
  "What you need, in a few sentences",
  "The product area or page involved",
] as const;

const NEVER_SEND_ITEMS = [
  "Passwords or one-time codes",
  "API keys or access tokens",
  "Customer or personal data",
  "Card or bank details",
] as const;

function SecurityShieldAlertIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#B85435]"
    >
      <path
        d="M9 2.25 14.5 4.75v4.75c0 3.25-2.35 5.75-5.5 6.5-3.15-.75-5.5-3.25-5.5-6.5V4.75L9 2.25Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M9 6v3.25M9 11.5h.01"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SecurityMailSmallIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#B85435]"
    >
      <path
        d="M2.75 4.75A1.25 1.25 0 0 1 4 3.5h8a1.25 1.25 0 0 1 1.25 1.25v6.5A1.25 1.25 0 0 1 12 12.5H4a1.25 1.25 0 0 1-1.25-1.25v-6.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="m3.25 5 4.75 3.25L12.75 5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SecurityEyeOffIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#B85435]"
    >
      <path
        d="m2.5 2.5 11 11M6.6 6.65a1.75 1.75 0 0 0 2.45 2.45"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M4.25 4.5C2.85 5.45 2 6.8 2 8c1.1 2.4 3.35 4 6 4 1.35 0 2.6-.4 3.65-1.15M11.65 9.25C12.95 8.35 13.7 7.1 14 6c-1.1-2.4-3.35-4-6-4-.55 0-1.08.07-1.6.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SecurityDocSmallIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#B85435]"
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

const SECURITY_NOTICE_ROWS = [
  { label: "Use SECURITY CONTACT only", Icon: SecurityMailSmallIcon },
  { label: "Keep details confidential until fixed", Icon: SecurityEyeOffIcon },
  { label: "Read our disclosure policy first", Icon: SecurityDocSmallIcon },
] as const;

function PressChannelIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.75 4.75A1.25 1.25 0 0 1 4 3.5h8a1.25 1.25 0 0 1 1.25 1.25v6.5A1.25 1.25 0 0 1 12 12.5H4a1.25 1.25 0 0 1-1.25-1.25v-6.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="m3.25 5 4.75 3.25L12.75 5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PressMediaKitIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m10.5 2.5 3 3-7.75 7.75-3-3L10.5 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PressNewsroomIcon() {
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

const PRESS_ANALYST_LINKS = [
  {
    prefix: "Press contact:",
    value: "newsroom.zoiqiest.com",
    Icon: PressChannelIcon,
  },
  {
    prefix: "Media kit:",
    value: "being prepared",
    Icon: PressMediaKitIcon,
  },
  {
    prefix: "Company news:",
    value: "see the Newsroom",
    Icon: PressNewsroomIcon,
  },
] as const;

const PRIVACY_RIGHTS_CHIPS = [
  "Access",
  "Correction",
  "Deletion",
  "Objection",
  "Portability",
] as const;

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

function AccBarrierIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.75 3.75l1.05 1.05M11.2 11.2l1.05 1.05M12.25 3.75 11.2 4.8M4.8 11.2l-1.05 1.05"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AccFormatsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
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

function AccKeyboardIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2"
        y="4"
        width="12"
        height="8"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M4.5 7h1M7.5 7h1M10.5 7h1M5 9.5h6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AccStatementIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 2.25v1.25M8 12.5v1.25M2.25 8H3.5M12.5 8h1.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ACCESSIBILITY_OPTIONS = [
  {
    title: "Report a barrier",
    description: "Tell us what didn\u2019t work, and where.",
    Icon: AccBarrierIcon,
  },
  {
    title: "Alternative formats",
    description: "Request content in another form.",
    Icon: AccFormatsIcon,
  },
  {
    title: "Keyboard & screen reader",
    description: "The contact options work without a mouse.",
    Icon: AccKeyboardIcon,
  },
  {
    title: "Accessibility statement",
    description: "Our goals and known issues.",
    Icon: AccStatementIcon,
  },
] as const;

const FORM_FEATURES = [
  "Five fields, most of them optional",
  "Protected against automated spam",
  "Privacy notice shown before you send",
] as const;

const MESSAGE_FLOW_STEPS = [
  {
    step: "01",
    title: "You send",
    description: "Your message and topic.",
    highlighted: false,
  },
  {
    step: "02",
    title: "Routed",
    description: "To the team that owns the topic.",
    highlighted: false,
  },
  {
    step: "03",
    title: "Confirmed",
    description: "A reference number by email.",
    highlighted: false,
  },
  {
    step: "04",
    title: "Answered",
    description: "By a person on that team.",
    highlighted: false,
  },
  {
    step: "05",
    title: "Closed",
    description: "Kept only as long as our notice says.",
    highlighted: true,
  },
] as const;

const OFFICES = [
  {
    name: "Global headquarters",
    addressLine1: "1401 21st Street, Suite R",
    addressLine2: "Sacramento, CA 95811, United States",
    image: "/images/contact-us/14.png",
    imageAlt:
      "Global headquarters workspace in Sacramento with rows of monitors",
  },
  {
    name: "European headquarters",
    addressLine1: "167\u2013169 Great Portland Street, 5th Floor",
    addressLine2: "London W1W 5PF, United Kingdom",
    image: "/images/contact-us/15.png",
    imageAlt:
      "European headquarters office in London with bright yellow feature wall",
  },
] as const;

const SPAM_PROTECTION_POINTS = [
  "Automated spam filtered out",
  "Accessible alternative to any challenge",
  "Your details are never sold or shared",
] as const;

const OTHER_ANSWER_LINKS = [
  {
    eyebrow: "Get help",
    title: "Help center",
    description: "Answers to common problems.",
    href: "/help-center",
  },
  {
    eyebrow: "Get help",
    title: "Contact support",
    description: "Help with your account or product.",
    href: "/support",
  },
  {
    eyebrow: "Get help",
    title: "Documentation",
    description: "Guides for using ZoiQuest.",
    href: "/docs",
  },
  {
    eyebrow: "Company",
    title: "About ZoiQuest",
    description: "Who we are and what we stand for.",
    href: "/about",
  },
] as const;

export default function ContactUsSections() {
  return (
    <>
      {/* 1. Choose a topic — What's your message about? (White section) */}
      <section
        id="choose-a-topic"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Choose a topic
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                What&apos;s your message about?
              </h2>
            </div>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Picking the right topic gets you to the team that can actually
              help, without being passed around.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
            {MESSAGE_TOPICS.map(
              ({ title, description, image, imageAlt, Icon }) => (
                <article
                  key={title}
                  className="flex flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
                >
                  <div className="relative aspect-[16/10.5] w-full overflow-hidden bg-[#EEF4F4]">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center gap-2">
                      <Icon />
                      <h3 className="text-[13.5px] font-bold leading-[18px] text-[#07282C]">
                        {title}
                      </h3>
                    </div>

                    <p className="mt-1.5 text-[11.5px] leading-[17px] text-[#51696B]">
                      {description}
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 2. Before you write — Share what's needed, nothing more (Soft tint #F5F9F9 section) */}
      <section
        id="before-you-write"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,470fr)_minmax(0,630fr)] lg:gap-12">
            <div className="relative aspect-[470/385] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/contact-us/10.png"
                alt="Support specialist wearing a headset and working with a laptop"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-top"
              />
            </div>

            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Before you write
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Share what&apos;s needed,
                <br />
                nothing more
              </h2>

              <p className="mt-3 max-w-[540px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                We only ask for details that help us route and answer your
                message. Sensitive information never belongs in a contact
                message.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[16px] border border-[#CBE8E4] bg-white p-5 shadow-[0_3px_12px_rgba(7,40,44,0.03)]">
                  <div className="flex items-center gap-2 text-[12.5px] font-bold text-[#0E7A72]">
                    <span className="inline-flex size-4 items-center justify-center rounded-full border border-[#0E7A72] text-[10px]">
                      &check;
                    </span>
                    <span>Include</span>
                  </div>

                  <ul className="mt-3.5 space-y-2.5 text-[11.5px] leading-[17px] text-[#51696B]">
                    {INCLUDE_ITEMS.map((item) => (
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
                    <span className="inline-flex size-4 items-center justify-center rounded-full border border-[#B85435] text-[10px]">
                      &times;
                    </span>
                    <span>Never send</span>
                  </div>

                  <ul className="mt-3.5 space-y-2.5 text-[11.5px] leading-[17px] text-[#51696B]">
                    {NEVER_SEND_ITEMS.map((item) => (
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
          </div>
        </div>
      </section>

      {/* 3. Security disclosure & Press & media (White section) */}
      <section
        id="report-security-issue"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          {/* Security disclosure warm callout card */}
          <div className="rounded-[24px] border border-[#F5E0D7] bg-[#FDF4EF] px-6 py-9 sm:rounded-[28px] sm:px-10 sm:py-11 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,510fr)_minmax(0,530fr)] lg:gap-12">
              <div>
                <div className="flex items-center gap-2">
                  <SecurityShieldAlertIcon />
                  <p className="text-[12px] font-semibold leading-[16px] tracking-[0.01em] text-[#9E472A]">
                    / Security disclosure
                  </p>
                </div>

                <h2 className="mt-2.5 text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#4A1C0E] sm:text-[34px] lg:text-[38px]">
                  Found a vulnerability? Don&apos;t
                  <br />
                  use a general form.
                </h2>

                <p className="mt-3 max-w-[450px] text-[12.5px] leading-[19px] text-[#7A4B3B] sm:text-[13px] sm:leading-[20px]">
                  Security reports go only to our responsible-disclosure
                  channel, where the security team handles them confidentially.
                  Please don&apos;t post details publicly or include them in
                  sales or support messages.
                </p>
              </div>

              <div className="space-y-3">
                {SECURITY_NOTICE_ROWS.map(({ label, Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-[12px] border border-[#F2DCD2] bg-white px-4 py-3.5 text-[12px] font-semibold text-[#3A1E15] shadow-[0_2px_8px_rgba(74,28,14,0.03)]"
                  >
                    <Icon />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Press & media sub-block */}
          <div className="mt-14 border-t border-[#E3ECEC] pt-14 lg:mt-16 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,520fr)_minmax(0,580fr)] lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Press &amp; media
                </p>

                <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                  For journalists and analysts
                </h2>

                <p className="mt-3 max-w-[490px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
                  For interviews, comments or background on ZoiQuest, contact
                  our press team. We&apos;ll only provide statements and figures
                  that have been approved for publication.
                </p>

                <ul className="mt-6 space-y-3">
                  {PRESS_ANALYST_LINKS.map(({ prefix, value, Icon }) => (
                    <li
                      key={prefix}
                      className="flex items-center gap-2.5 text-[12px] leading-[18px] text-[#51696B]"
                    >
                      <Icon />
                      <span>
                        <strong className="font-bold text-[#07282C]">
                          {prefix}
                        </strong>{" "}
                        <span className="font-mono text-[11.5px] text-[#0E7A72]">
                          {value}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
                <Image
                  src="/images/contact-us/11.png"
                  alt="Press and communications team working beside monitors in an open studio"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Privacy requests & Accessibility (Soft tint #F5F9F9 section) */}
      <section
        id="privacy-and-accessibility"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          {/* Privacy requests sub-block */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,520fr)_minmax(0,580fr)] lg:gap-12">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/contact-us/12.png"
                alt="Team members discussing privacy and data records at a desk"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover object-top"
              />
            </div>

            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Privacy requests
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Questions about your
                <br />
                personal data
              </h2>

              <p className="mt-3 max-w-[490px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                To access, correct or delete your data, or to ask how it&apos;s
                used, go to the Privacy center. Requests there are tracked and
                handled under our privacy notice.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {PRIVACY_RIGHTS_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center rounded-full border border-[#CBE0DF] bg-white px-3 py-1 text-[10.5px] font-semibold leading-[14px] text-[#4A6366]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  href="/privacy-center"
                  className="group inline-flex h-[42px] items-center justify-center gap-2 rounded-full border border-[#CBE0DF] bg-white px-5 text-[12.5px] font-bold leading-[16px] text-[#07282C] shadow-[0_2px_10px_rgba(7,40,44,0.04)] transition-colors hover:border-[#0E7A72]"
                >
                  <span>Go to the Privacy center</span>
                  <ArrowRightSmallIcon />
                </Link>
              </div>
            </div>
          </div>

          {/* Accessibility sub-block */}
          <div className="mt-14 border-t border-[#E3ECEC] pt-14 lg:mt-16 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,620fr)_minmax(0,480fr)] lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Accessibility
                </p>

                <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                  Need help using our site?
                </h2>

                <p className="mt-3 max-w-[540px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                  If something doesn&apos;t work with your assistive technology,
                  or you need information in another format, tell us. We&apos;ll
                  list only the support options we can truly provide.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {ACCESSIBILITY_OPTIONS.map(({ title, description, Icon }) => (
                    <div
                      key={title}
                      className="flex items-start gap-3 rounded-[14px] border border-[#E3ECEC] bg-white p-4 shadow-[0_3px_12px_rgba(7,40,44,0.03)]"
                    >
                      <Icon />
                      <div>
                        <h3 className="text-[12.5px] font-bold leading-[17px] text-[#07282C]">
                          {title}
                        </h3>
                        <p className="mt-0.5 text-[11px] leading-[16px] text-[#6B8284]">
                          {description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative aspect-[480/430] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
                <Image
                  src="/images/contact-us/13.png"
                  alt="Team collaborating around a table in a sunlit workspace"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Contact form — A short form, coming soon (White section) */}
      <section
        id="contact-form"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,450fr)_minmax(0,650fr)] lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Contact form
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                A short form, coming
                <br />
                soon
              </h2>

              <p className="mt-3 max-w-[410px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                The form will go live once every topic is routed to a team that
                monitors it. It asks only for what&apos;s needed, and tells you
                how your details are used before you send.
              </p>

              <ul className="mt-6 space-y-3">
                {FORM_FEATURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[12px] font-medium leading-[18px] text-[#4A6366]"
                  >
                    <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-[#0E7A72] text-[10px] font-bold text-[#0E7A72]">
                      &check;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 shadow-[0_14px_36px_rgba(7,40,44,0.06)] sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#7A9193]">
                  Contact form &middot; Preview
                </p>

                <span className="inline-flex items-center rounded-full border border-[#E3ECEC] bg-[#F3F7F7] px-2.5 py-0.5 text-[9.5px] font-semibold leading-[14px] text-[#6B8284]">
                  Not yet available
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-[11px] font-bold leading-[16px] text-[#07282C]">
                    Topic
                  </label>
                  <div className="mt-1.5 flex h-[38px] items-center justify-between rounded-[8px] border border-[#E3ECEC] bg-[#F8FBFB] px-3 text-[12px] text-[#7A9193]">
                    <span>Sales &amp; demos</span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-[#7A9193]"
                    >
                      <path
                        d="m4.5 6.5 3.5 3.5 3.5-3.5"
                        stroke="currentColor"
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold leading-[16px] text-[#07282C]">
                      Full name
                    </label>
                    <div className="mt-1.5 flex h-[38px] items-center rounded-[8px] border border-[#E3ECEC] bg-[#F8FBFB] px-3 text-[12px] text-[#9EB7B9]">
                      Your name
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold leading-[16px] text-[#07282C]">
                      Work email
                    </label>
                    <div className="mt-1.5 flex h-[38px] items-center rounded-[8px] border border-[#E3ECEC] bg-[#F8FBFB] px-3 text-[12px] text-[#9EB7B9]">
                      name@company.com
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold leading-[16px] text-[#07282C]">
                    Company (optional)
                  </label>
                  <div className="mt-1.5 flex h-[38px] items-center rounded-[8px] border border-[#E3ECEC] bg-[#F8FBFB] px-3 text-[12px] text-[#9EB7B9]">
                    Company name
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold leading-[16px] text-[#07282C]">
                    Your message
                  </label>
                  <div className="mt-1.5 flex min-h-[78px] items-start rounded-[8px] border border-[#E3ECEC] bg-[#F8FBFB] p-3 text-[12px] text-[#9EB7B9]">
                    How can we help? No passwords or personal data, please.
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-1 text-[10.5px] leading-[15px] text-[#6B8284]">
                  <span className="mt-0.5 inline-block size-3.5 shrink-0 rounded-[3px] border border-[#CBD8D9] bg-white" />
                  <span>
                    I&apos;ve read the{" "}
                    <strong className="font-bold text-[#07282C]">
                      PRIVACY NOTICE
                    </strong>{" "}
                    and agree my details are used to reply.
                  </span>
                </div>

                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="flex h-[38px] w-full cursor-not-allowed items-center justify-center rounded-[8px] bg-[#E8EFEF] px-4 text-[11.5px] font-semibold text-[#8FA9AC]"
                >
                  Send message (not yet available)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. What happens next — From your message to a reply (Dark #062428 section) */}
      <section
        id="what-happens-next"
        className="w-full bg-[#062428] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / What happens next
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
                From your message to a reply
              </h2>
            </div>

            <p className="max-w-[445px] text-[13px] leading-[20px] text-[#9EB7B9] sm:text-[14px] sm:leading-[22px]">
              Each step happens only when it really has. You&apos;ll never see
              &ldquo;sent&rdquo; unless your message actually arrived.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
            {MESSAGE_FLOW_STEPS.map(
              ({ step, title, description, highlighted }) => (
                <article
                  key={step}
                  className={`flex flex-col justify-between rounded-[16px] border p-5 ${
                    highlighted
                      ? "border-[#2B7C78] bg-[#144D52]"
                      : "border-white/10 bg-[#0A2E33]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex size-8 items-center justify-center rounded-[8px] border border-[#00C8B8]/25 bg-[#00C8B8]/10 text-[12px] font-bold text-[#00C8B8]">
                        {step}
                      </span>

                      <span className="font-mono text-[11px] font-semibold text-[#8FA9AC]">
                        {step}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[14px] font-bold leading-[20px] text-white">
                      {title}
                    </h3>

                    <p className="mt-1.5 text-[11.5px] leading-[17px] text-[#9EB7B9]">
                      {description}
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 7. Honest confirmations & Offices (White section) */}
      <section
        id="confirmations-and-offices"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          {/* Honest confirmations sub-block */}
          <div>
            <div className="mx-auto max-w-[700px] text-center">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Honest confirmations
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                &ldquo;Received&rdquo; means someone has it
              </h2>

              <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
                The confirmation screen tells the truth, including when
                something goes wrong.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
              <div className="rounded-[16px] border border-[#CBE8E4] bg-[#F8FCFB] p-5 sm:p-6">
                <div className="flex items-center gap-2 text-[13px] font-bold text-[#07282C]">
                  <span className="inline-flex size-4 items-center justify-center rounded-full border border-[#0E7A72] text-[10px] font-bold text-[#0E7A72]">
                    &check;
                  </span>
                  <span>Message received</span>
                </div>

                <p className="mt-2 text-[11.5px] leading-[18px] text-[#51696B]">
                  Reference{" "}
                  <strong className="font-mono font-bold text-[#07282C]">
                    ZQ-CON-2026-001842
                  </strong>
                  . We&apos;ve emailed you a copy. The Sales team will reply.
                </p>

                <p className="mt-3 font-mono text-[9px] font-semibold uppercase tracking-[0.06em] text-[#0E7A72]">
                  Sample &middot; Shown only with a real receipt
                </p>
              </div>

              <div className="rounded-[16px] border border-[#F3D8CE] bg-[#FFFDFC] p-5 sm:p-6">
                <div className="flex items-center gap-2 text-[13px] font-bold text-[#07282C]">
                  <span className="inline-flex size-4 items-center justify-center rounded-full border border-[#B85435] text-[10px] font-bold text-[#B85435]">
                    !
                  </span>
                  <span>We couldn&apos;t send your message</span>
                </div>

                <p className="mt-2 text-[11.5px] leading-[18px] text-[#51696B]">
                  Nothing was sent. Your text is still here. Try again, or email{" "}
                  <span className="font-mono text-[#6B8284]">
                    contact.zoiqiest.com
                  </span>
                  .
                </p>

                <p className="mt-3 font-mono text-[9px] font-semibold uppercase tracking-[0.06em] text-[#B85435]">
                  Sample &middot; No fake success
                </p>
              </div>
            </div>
          </div>

          {/* Offices sub-block */}
          <div className="mt-14 border-t border-[#E3ECEC] pt-14 lg:mt-16 lg:pt-16">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Offices
                </p>

                <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                  Where to find us
                </h2>
              </div>

              <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
                Postal addresses for our two offices. Please contact us before
                visiting.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {OFFICES.map(
                ({ name, addressLine1, addressLine2, image, imageAlt }) => (
                  <article
                    key={name}
                    className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_6px_24px_rgba(7,40,44,0.04)]"
                  >
                    <div className="relative aspect-[25/9.5] w-full overflow-hidden bg-[#EEF4F4]">
                      <Image
                        src={image}
                        alt={imageAlt}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover object-center"
                      />
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-2">
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className="size-4 shrink-0 text-[#0E7A72]"
                        >
                          <path
                            d="M8 13.5s4.5-3.9 4.5-7.25a4.5 4.5 0 1 0-9 0C3.5 9.6 8 13.5 8 13.5Z"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinejoin="round"
                          />
                          <circle
                            cx="8"
                            cy="6.25"
                            r="1.4"
                            stroke="currentColor"
                            strokeWidth="1.35"
                          />
                        </svg>
                        <h3 className="text-[14px] font-bold leading-[20px] text-[#07282C]">
                          {name}
                        </h3>
                      </div>

                      <p className="mt-1.5 pl-6 text-[11.5px] leading-[17px] text-[#6B8284]">
                        {addressLine1}
                        <br />
                        {addressLine2}
                      </p>
                    </div>
                  </article>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Spam & abuse & Other ways to find answers (Soft tint #F5F9F9 section) */}
      <section
        id="spam-and-other-ways"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          {/* Spam & abuse sub-block */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,510fr)_minmax(0,590fr)] lg:gap-12">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/contact-us/16.png"
                alt="Support specialists seated in front of status monitors"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover object-top"
              />
            </div>

            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Spam &amp; abuse
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Protected, without locking
                <br />
                people out
              </h2>

              <p className="mt-3 max-w-[490px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                We filter automated spam and abuse so real messages get through.
                Any check we use will have an accessible alternative, and we
                never sell or share contact details.
              </p>

              <ul className="mt-6 space-y-3">
                {SPAM_PROTECTION_POINTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[12px] font-medium leading-[18px] text-[#4A6366]"
                  >
                    <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-[#0E7A72] text-[10px] font-bold text-[#0E7A72]">
                      &check;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Other ways to find answers sub-block */}
          <div className="mt-14 border-t border-[#E3ECEC] pt-14 lg:mt-16 lg:pt-16">
            <div className="mx-auto max-w-[700px] text-center">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Other ways to find answers
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                You might not need to wait for a reply
              </h2>

              <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
                Many questions are already answered in our help resources.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
              {OTHER_ANSWER_LINKS.map(
                ({ eyebrow, title, description, href }) => (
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
                ),
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
