import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FIELDS = [
  {
    icon: "/images/source-provenance/icons/challenge-version.svg",
    title: "Statement version",
    description: "The exact claim, versioned so it can be cited.",
  },
  {
    icon: "/images/source-provenance/icons/challenge-timestamp.svg",
    title: "Timestamp",
    description: "When each stage happened, independently.",
  },
  {
    icon: "/images/source-provenance/icons/challenge-rights.svg",
    title: "Rights basis",
    description: "The permission the statement rests on.",
  },
  {
    icon: "/images/source-provenance/icons/challenge-revision.svg",
    title: "Method revision",
    description: "Which method version produced it.",
  },
  {
    icon: "/images/source-provenance/icons/challenge-limits.svg",
    title: "Stated limits",
    description: "What the statement explicitly can’t show.",
  },
  {
    icon: "/images/source-provenance/icons/challenge-reproduce.svg",
    title: "Reproduce path",
    description: "How, in principle, it could be re-examined.",
  },
];

/** Section 13 — Built to be questioned (What an evidence card lets you challenge) */
export default function ChallengeCard() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Built to be questioned</span>
            </p>
            <SplitText
              as="h2"
              text="What an evidence card lets you challenge"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[780px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Trust comes from being able to interrogate a claim, not from a
              badge. These are the things a card is designed to expose.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {FIELDS.map((field, idx) => (
            <Reveal key={field.title} delay={idx * 60}>
              <div className="flex h-full min-h-[90px] flex-col justify-center rounded-[12px] border border-[#DCE8E8] bg-white px-[19px] py-[19px]">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={field.icon}
                    alt=""
                    width={19}
                    height={19}
                    unoptimized
                    className="size-[19px] shrink-0"
                  />
                  <h3 className="text-[15px] font-semibold leading-6 text-[#284648]">
                    {field.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[21.6px] text-[#284648]">
                  {field.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
