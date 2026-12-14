import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/release-notes/";
const ICON = "/images/release-notes/icons/";

const REVISIONS = [
  {
    rev: "Revision 2",
    note: "Marked withdrawn, guidance added",
    date: "09 Dec 2026",
  },
  {
    rev: "Revision 1",
    note: "Original publication",
    date: "02 Dec 2026",
  },
] as const;

const GUARANTEES = [
  {
    icon: `${ICON}corrections-history.svg`,
    text: "A dated revision history on every note",
  },
  {
    icon: `${ICON}corrections-links.svg`,
    text: "Permanent links that never break",
  },
] as const;

export default function CorrectionsRollbacks() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_518px] lg:gap-16">
          <Reveal className="min-w-0">
            <article className="flex flex-col gap-4 rounded-[22px] border border-[#E3ECEC] bg-white p-7 shadow-[0_24px_60px_0_rgba(7,40,44,0.08)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12px] font-bold tracking-[0.12em] text-[#51696B]">
                  SAMPLE-ROLLBACK-001 · ILLUSTRATIVE
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3F3] px-3 py-1.5 text-[13px] font-bold text-[#51696B]">
                  <Image
                    src={`${ICON}label-withdrawn.svg`}
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                  />
                  <span>Withdrawn</span>
                </span>
              </div>

              <div className="flex items-start gap-2.5 rounded-[12px] bg-[#FFF4D6] px-4 py-3.5 text-[15px] text-[#5C4300]">
                <Image
                  src={`${ICON}note-rollback.svg`}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="mt-0.5 size-[18px] shrink-0"
                />
                <p>
                  <strong className="font-bold">
                    Rolled back on 09 Dec 2026.
                  </strong>{" "}
                  Use 2.3.2 instead. The original note is kept below.
                </p>
              </div>

              <div className="flex flex-col">
                {REVISIONS.map((row) => (
                  <div
                    key={row.rev}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3ECEC] py-3 text-[14px]"
                  >
                    <span className="text-[#0C2E30]">
                      <strong className="font-bold">{row.rev}</strong> ·{" "}
                      {row.note}
                    </span>
                    <span className="text-[#51696B]">{row.date}</span>
                  </div>
                ))}
              </div>

              <p className="text-[13px] text-[#51696B]">
                Specimen only. Not an actual withdrawn ZoiQuest feature.
              </p>
            </article>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-4">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Corrections &amp; rollbacks
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="We never quietly rewrite history"
              className={H2}
            />
            <Reveal delay={0.08}>
              <p className="text-[17px] leading-[1.65] text-[#51696B]">
                If a release is rolled back or a note was wrong, the original
                stays visible, marked clearly, with what changed and what to do
                now.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <ul className="mt-2 flex flex-col gap-3">
                {GUARANTEES.map((item) => (
                  <li key={item.text} className="flex items-center gap-3">
                    <Image
                      src={item.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] shrink-0"
                    />
                    <span className="text-[15px] text-[#0C2E30]">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="relative mt-4 h-[240px] overflow-hidden rounded-[18px] sm:h-[291px]">
                <Image
                  src={`${IMG}corrections-rollbacks.webp`}
                  alt="Revision audit log and permanent release URLs"
                  fill
                  sizes="(max-width: 1024px) 100vw, 518px"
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
