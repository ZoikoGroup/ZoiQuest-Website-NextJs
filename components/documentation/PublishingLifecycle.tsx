import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/documentation/icons/";

const STAGES = [
  {
    number: "01",
    title: "Draft",
    description:
      "Written from verified product behavior once the feature behind it ships.",
    icon: "pub-draft.svg",
    highlighted: false,
  },
  {
    number: "02",
    title: "Technical review",
    description:
      "A second engineer or SME runs every step against the matching release.",
    icon: "pub-review.svg",
    highlighted: false,
  },
  {
    number: "03",
    title: "Security scan",
    description:
      "Checked automatically for leaked keys, tokens, internal hosts, or sensitive data.",
    icon: "pub-scan.svg",
    highlighted: false,
  },
  {
    number: "04",
    title: "Approve & publish",
    description:
      "Signed off by a separate reviewer before becoming visible in public search.",
    icon: "pub-approve.svg",
    highlighted: false,
  },
  {
    number: "05",
    title: "Correct or withdraw",
    description:
      "Dated edits or clear notices when something changes or a feature is retired.",
    icon: "pub-correct.svg",
    highlighted: true,
  },
] as const;

export default function PublishingLifecycle() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[740px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / How guides are published
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Written, checked by someone else, then released"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#51696B]">
              Drafts never appear in public search. The person who writes a
              guide can&apos;t approve it.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map((stage, i) => (
            <Reveal key={stage.number} delay={0.05 * i}>
              <div
                className={`flex h-full flex-col rounded-[20px] border p-6 ${
                  stage.highlighted
                    ? "border-[#10535A] bg-[#10535A] text-white"
                    : "border-[#E3ECEC] bg-[#F8FBFB] text-[#0C2E30]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[13px] font-bold tracking-[0.06em] ${
                      stage.highlighted ? "text-[#B7E4DF]" : "text-[#0A6B66]"
                    }`}
                  >
                    {stage.number}
                  </span>
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      stage.highlighted ? "bg-white/15" : "bg-[#E2F7F4]"
                    }`}
                  >
                    <Image
                      src={`${ICON}${stage.icon}`}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <h3
                  className={`mt-5 text-[18px] font-bold leading-[1.3] ${
                    stage.highlighted ? "text-white" : "text-[#0C2E30]"
                  }`}
                >
                  {stage.title}
                </h3>
                <p
                  className={`mt-2 text-[14px] leading-[1.6] ${
                    stage.highlighted ? "text-[#D9EFED]" : "text-[#51696B]"
                  }`}
                >
                  {stage.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
