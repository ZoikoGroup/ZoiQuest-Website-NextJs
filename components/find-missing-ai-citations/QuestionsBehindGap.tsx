import Image from "next/image";

function MentionBadgeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 9h8" />
      <path d="M8 13h5" />
    </svg>
  );
}

function QuoteBadgeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5.5 16.5h2.5a2 2 0 0 0 2-2V9.5a2 2 0 0 0-2-2H6.5v4.5H10" />
      <path d="M14.5 16.5H17a2 2 0 0 0 2-2V9.5a2 2 0 0 0-2-2h-1.5v4.5H19" />
    </svg>
  );
}

function ListBadgeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="5" cy="7" r="1" fill="currentColor" stroke="none" />
      <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="5" cy="17" r="1" fill="currentColor" stroke="none" />
      <path d="M9 7h10" />
      <path d="M9 12h10" />
      <path d="M9 17h10" />
    </svg>
  );
}

function FocusBadgeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 4H5a1 1 0 0 0-1 1v2" />
      <path d="M17 4h2a1 1 0 0 1 1 1v2" />
      <path d="M20 17v2a1 1 0 0 1-1 1h-2" />
      <path d="M7 20H5a1 1 0 0 1-1-1v-2" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

const CARDS = [
  {
    src: "/images/find/4.png",
    alt: "Team collaborating in a modern office with laptops",
    Icon: MentionBadgeIcon,
    title: "Mentioned but not cited?",
    description: "Spot eligible answers with a gap.",
  },
  {
    src: "/images/find/5.png",
    alt: "Analysts reviewing citation sources on a desktop monitor",
    Icon: QuoteBadgeIcon,
    title: "Who's cited instead?",
    description: "See the attributed source, where exposed.",
  },
  {
    src: "/images/find/6.png",
    alt: "Researchers discussing evidence and prioritization with a laptop",
    Icon: ListBadgeIcon,
    title: "Is the gap worth closing?",
    description: "Prioritize by evidence and relevance.",
  },
  {
    src: "/images/find/7.png",
    alt: "Team inspecting sample coverage data on a screen",
    Icon: FocusBadgeIcon,
    title: "Absent, or just unobserved?",
    description: "Tell a true gap from missing coverage.",
  },
];

/** Section 5 — What it helps you answer (The questions behind a gap) */
export default function QuestionsBehindGap() {
  return (
    <section className="w-full bg-[#F4F8F8]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[112px]">
        <p className="text-xs font-medium tracking-[0.04em] text-[#179C8B]">
          / What it helps you answer
        </p>

        <h2 className="mt-2.5 text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-[#07282C] sm:text-5xl lg:text-[50px] lg:leading-[56px]">
          The questions behind a gap
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {CARDS.map(({ src, alt, Icon, title, description }) => (
            <article
              key={title}
              className="flex flex-col overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white shadow-[0_1px_2px_rgba(7,40,44,0.03)]"
            >
              <div className="relative h-[156px] w-full overflow-hidden bg-[#E5ECEC]">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top"
                />
                <div className="absolute bottom-3 left-3 flex size-9 items-center justify-center rounded-[10px] border border-[#E3ECEC] bg-white text-[#14A89B] shadow-xs">
                  <Icon className="size-4" />
                </div>
              </div>

              <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
                <h3 className="text-[15px] font-semibold leading-5 tracking-[-0.015em] text-[#07282C]">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-[18px] text-[#5C7073]">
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
