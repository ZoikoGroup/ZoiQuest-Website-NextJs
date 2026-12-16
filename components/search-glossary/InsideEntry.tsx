import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import CopyLinkButton from "./CopyLinkButton";
import { termId } from "./data";
import { BookMarkedIcon, HistoryIcon, InfoIcon, LinkIcon } from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const FEATURES = [
  { icon: LinkIcon, label: "A permanent link to every term" },
  { icon: BookMarkedIcon, label: "The source each definition rests on" },
  { icon: HistoryIcon, label: "Dated notes when a definition changes" },
];

const RELATED = ["Brand mention", "Referral", "Source attribution", "Verification"];

/** Section — INSIDE AN ENTRY (Open a term for the full picture) */
export default function InsideEntry() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,498px)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <Eyebrow>Inside an entry</Eyebrow>
            <SplitText
              as="h2"
              lines={["Open a term for the full", "picture"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Each term expands to show context, related terms, the source",
                  "behind it and when it was last reviewed. Changes are noted in",
                  "plain language.",
                ]}
              />
            </p>

            <ul className="mt-8 flex flex-col gap-3">
              {FEATURES.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 text-[15px] leading-6 text-[#0C2E30]"
                >
                  <Icon className="size-[18px] shrink-0 text-[#0A6B66]" />
                  {label}
                </li>
              ))}
            </ul>

            <div className="relative mt-9 aspect-[498/281] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/search-glossary/entry-laptop-on-desk.webp"
                alt="Open laptop on a wooden desk beside notebooks and a pen"
                fill
                sizes="(min-width: 1024px) 498px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <article className="rounded-[24px] border border-[#E3ECEC] bg-white p-6 shadow-[0_24px_60px_-20px_rgba(12,46,48,0.18)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#51696B]">
                  Measurement · Entry
                </p>
                <CopyLinkButton anchor={termId("Citation")} />
              </div>

              <h3 className="mt-4 text-[26px] font-bold leading-8 text-[#0C2E30]">
                Citation
              </h3>
              <p className="mt-4 text-[17px] leading-7 text-[#0C2E30]">
                A source reference shown with content.
              </p>

              <div className="mt-5 rounded-[12px] bg-[#F1F6F6] px-4 py-4 text-[15px] leading-6 text-[#0C2E30]">
                <strong className="font-bold">In context:</strong> in AI answers,
                a citation is usually a link or source label beside a statement.
                It tells you where to check, not that the statement is correct.
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-[12px] bg-[#FCE9DF] px-4 py-3.5 text-[15px] leading-6 text-[#5B2208]">
                <InfoIcon className="mt-[3px] size-[18px] shrink-0 text-[#9A3B0C]" />
                <p>
                  <strong className="font-bold">Not the same as</strong> an
                  endorsement, a click or a referral visit.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[14px] text-[#51696B]">Related:</span>
                {RELATED.map((r) => (
                  <a
                    key={r}
                    href={`#${termId(r)}`}
                    className="inline-flex h-8 items-center rounded-full border border-[#BFDCD8] px-3.5 text-[13px] font-semibold text-[#0C2E30] transition-colors hover:border-[#00C8B8] hover:text-[#0A6B66]"
                  >
                    {r}
                  </a>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
