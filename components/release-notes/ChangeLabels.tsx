import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/release-notes/icons/";

const LABELS = [
  {
    icon: `${ICON}label-added.svg`,
    name: "Added",
    text: "Something new you can now use.",
    pillBg: "bg-[#E2F7F4]",
    pillText: "text-[#0A6B66]",
  },
  {
    icon: `${ICON}label-changed.svg`,
    name: "Changed",
    text: "Existing behaviour now works differently.",
    pillBg: "bg-[#E6EFEF]",
    pillText: "text-[#10535A]",
  },
  {
    icon: `${ICON}label-fixed.svg`,
    name: "Fixed",
    text: "A problem you may have seen is resolved.",
    pillBg: "bg-[#E2F7F4]",
    pillText: "text-[#0A6B66]",
  },
  {
    icon: `${ICON}label-security.svg`,
    name: "Security",
    text: "A security update, disclosed when it's safe to.",
    pillBg: "bg-[#FCEDE4]",
    pillText: "text-[#8A3A12]",
  },
  {
    icon: `${ICON}label-deprecated.svg`,
    name: "Deprecated",
    text: "Still works, but will be retired on a set date.",
    pillBg: "bg-[#FFF4D6]",
    pillText: "text-[#7A5A00]",
  },
  {
    icon: `${ICON}label-removed.svg`,
    name: "Removed",
    text: "No longer available from the stated date.",
    pillBg: "bg-[#FCEDE4]",
    pillText: "text-[#8A3A12]",
  },
  {
    icon: `${ICON}label-docs.svg`,
    name: "Docs",
    text: "A guide was updated. The product itself didn't change.",
    pillBg: "bg-[#EEF3F3]",
    pillText: "text-[#51696B]",
  },
  {
    icon: `${ICON}label-withdrawn.svg`,
    name: "Withdrawn",
    text: "Rolled back or corrected. The original note stays visible.",
    pillBg: "bg-[#EEF3F3]",
    pillText: "text-[#51696B]",
  },
] as const;

export default function ChangeLabels() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Change labels
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Eight labels tell you what kind of change it is"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 text-[17px] leading-[28px] text-[#51696B]">
              Every label has an icon and a word, so it never depends on colour
              alone.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LABELS.map((item, i) => (
            <Reveal key={item.name} delay={0.04 * i}>
              <article className="flex h-full flex-col items-start gap-3 rounded-[16px] border border-[#E3ECEC] bg-[#F4F8F8] p-[23px]">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold ${item.pillBg} ${item.pillText}`}
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                  />
                  <span>{item.name}</span>
                </span>
                <p className="text-[15px] leading-[1.55] text-[#51696B]">
                  {item.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
