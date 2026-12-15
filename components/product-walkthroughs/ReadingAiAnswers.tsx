import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/product-walkthroughs/";
const ICON = "/images/product-walkthroughs/icons/";

const EXPLANATIONS = [
  {
    title: "Mention",
    body: '"Northpeak" is named.',
    highlighted: true,
  },
  {
    title: "Citation",
    body: "A third-party site is linked, not Northpeak's.",
    highlighted: true,
  },
  {
    title: "Referral",
    body: "Unknown. Nothing here shows a visit.",
    highlighted: false,
  },
] as const;

export default function ReadingAiAnswers() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[minmax(0,678px)_1fr] xl:gap-16">
          <Reveal>
            <article className="flex flex-col gap-4 rounded-[22px] border border-[#E3ECEC] bg-white p-7 shadow-[0_24px_60px_rgba(7,40,44,0.08)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#51696B]">
                  W02 · SPECIMEN ANSWER
                </span>
                <span className="rounded-full bg-[#FCEDE4] px-2.5 py-1 text-[12px] font-bold text-[#8A3A12]">
                  FICTIONAL
                </span>
              </div>

              <div className="rounded-[12px] bg-[#F4F8F8] px-4 py-4">
                <p className="text-[12px] font-bold tracking-[0.08em] text-[#51696B]">
                  PROMPT
                </p>
                <p className="mt-1 text-[15px] font-semibold text-[#0C2E30]">
                  &quot;Which hiking boots are best for wet trails?&quot;
                </p>
              </div>

              <p className="text-[15px] leading-[1.7] text-[#0C2E30]">
                Waterproof membranes and deep lugs matter most. Several
                reviewers recommend{" "}
                <mark className="rounded-[4px] bg-[#E2F7F4] px-1.5 py-0.5 font-bold text-[#0A6B66]">
                  Northpeak
                </mark>{" "}
                trail boots for grip in mud{" "}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDCD9] px-2.5 py-0.5 align-middle text-[12px] font-bold text-[#10535A]">
                  <Image
                    src={`${ICON}domain-link.svg`}
                    alt=""
                    width={12}
                    height={12}
                    className="h-3 w-3 shrink-0"
                    aria-hidden="true"
                  />
                  <span>example-outdoors.test</span>
                </span>
                , while budget options vary widely.
              </p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {EXPLANATIONS.map((item) => (
                  <div
                    key={item.title}
                    className={`rounded-[12px] border p-3.5 text-[13px] leading-[1.5] text-[#0C2E30] ${
                      item.highlighted
                        ? "border-[#BFDCD9]"
                        : "border-[#E3ECEC]"
                    }`}
                  >
                    <p className="font-bold">{item.title}</p>
                    <p className="mt-0.5 text-[#51696B]">{item.body}</p>
                  </div>
                ))}
              </div>

              <p className="text-[13px] leading-[1.55] text-[#51696B]">
                Provider, date and locale: [RECORDED WITH EACH REAL
                OBSERVATION]. This sample isn&apos;t output from any real AI
                provider.
              </p>
            </article>
          </Reveal>

          <div className="space-y-4">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Reading AI answers
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Named isn't the same as cited"
              className={H2}
            />
            <Reveal delay={0.1}>
              <p className="text-[17px] leading-[1.65] text-[#51696B]">
                W02 walks through a sample answer and separates a brand mention,
                a source citation and a visit you can actually trace.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="relative mt-4 h-[280px] w-full overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <Image
                  src={`${IMG}ai-answers-sample.webp`}
                  alt="Separating brand mentions, source citations, and referrals in AI answers"
                  fill
                  sizes="(max-width: 1280px) 100vw, 498px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
