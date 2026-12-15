import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/product-walkthroughs/icons/";

const FORMATS = [
  {
    title: "Written walkthrough",
    description:
      "Steps and annotated sample screens. The first format we'll publish.",
    status: "In review",
    tone: "amber",
    icon: "format-written.svg",
  },
  {
    title: "Captioned video",
    description:
      "Only with accurate captions, a transcript and cleared rights.",
    status: "Not yet available",
    tone: "muted",
    icon: "format-video.svg",
  },
  {
    title: "Guided in-app tour",
    description: "Only after the feature ships. You can always skip or exit.",
    status: "Not released",
    tone: "muted",
    icon: "format-tour.svg",
  },
  {
    title: "Sample sandbox",
    description: "Only with fully synthetic data and strict isolation.",
    status: "Not offered",
    tone: "muted",
    icon: "format-sandbox.svg",
  },
] as const;

export default function FourFormats() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[638px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Four formats
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Each format opens only when it's real"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[474px] text-[17px] leading-[1.65] text-[#51696B]">
              We start with written walkthroughs. Video, in-app tours and a
              sandbox each need their own checks before they appear.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FORMATS.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <article className="flex h-full flex-col justify-between gap-5 rounded-[18px] border border-[#E3ECEC] bg-white p-[22px]">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={`${ICON}${item.icon}`}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.55] text-[#51696B]">
                    {item.description}
                  </p>
                </div>

                <div>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-[12px] font-bold ${
                      item.tone === "amber"
                        ? "bg-[#FFF4D6] text-[#7A5A00]"
                        : "bg-[#EEF3F3] text-[#51696B]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
