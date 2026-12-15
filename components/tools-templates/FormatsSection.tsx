import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FORMAT_CARDS: {
  title: string;
  description: ReactNode;
  status: string;
  inReview: boolean;
  image: string;
  icon: string;
}[] = [
  {
    title: "Online worksheet",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Read, fill in and print from your
        </span>
        <br className="hidden xl:inline" /> browser. No account needed.
      </>
    ),
    status: "In review",
    inReview: true,
    image: "/images/tools-templates/fmt-html.webp",
    icon: "/images/tools-templates/icons/fmt-card-html.svg",
  },
  {
    title: "Word (.docx)",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          For briefs and reports you edit
        </span>
        <br className="hidden xl:inline" /> offline.
      </>
    ),
    status: "Not yet available",
    inReview: false,
    image: "/images/tools-templates/fmt-word.webp",
    icon: "/images/tools-templates/icons/fmt-card-word.svg",
  },
  {
    title: "Excel (.xlsx)",
    description: "For logs, registers and trackers.",
    status: "Not yet available",
    inReview: false,
    image: "/images/tools-templates/fmt-excel.webp",
    icon: "/images/tools-templates/icons/fmt-card-excel.svg",
  },
  {
    title: "PDF",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          A fixed copy for sharing and
        </span>
        <br className="hidden xl:inline" /> printing.
      </>
    ),
    status: "Not yet available",
    inReview: false,
    image: "/images/tools-templates/fmt-pdf.webp",
    icon: "/images/tools-templates/icons/fmt-card-pdf.svg",
  },
];

/** Section 09 — Formats (Download buttons only for files that exist) */
export default function FormatsSection() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Formats
            </p>

            <SplitText
              as="h2"
              lines={["Download buttons only for files that", "exist"]}
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[700px] text-[15px] leading-[26px] text-[#51696B] lg:text-[17px] lg:leading-[28px] lg:whitespace-nowrap">
              Each format is checked for accessibility, rights and file
              integrity before it&apos;s offered.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4">
          {FORMAT_CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 55}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative aspect-[293/183] w-full">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1400px) 295px, (min-width: 1024px) 23vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 min-[1400px]:p-[22px]">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={card.icon}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="size-5 shrink-0"
                      />
                      <h3 className="text-[18px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                        {card.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-[13.5px] font-normal leading-[21.5px] text-[#51696B] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <span
                      className={`inline-flex h-[26px] items-center rounded-full px-2.5 text-[12px] font-bold leading-[16.39px] ${
                        card.inReview
                          ? "bg-[#FFF4D6] text-[#7A5A00]"
                          : "bg-[#EEF3F3] text-[#51696B]"
                      }`}
                    >
                      {card.status}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
