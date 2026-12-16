import { Reveal, SplitText } from "@/components/home";
import {
  BadgeCheckIcon,
  BookMarkedIcon,
  HistoryIcon,
  TagIcon,
  UserCheckIcon,
} from "./icons";
import { BODY_DARK, CONTAINER, Eyebrow, H2_DARK, Lines } from "./ui";

const STEPS = [
  { icon: BookMarkedIcon, title: "Sourced", body: "Each term traced to a reliable source." },
  { icon: UserCheckIcon, title: "Expert review", body: "Checked by a subject specialist." },
  { icon: TagIcon, title: "Scoped", body: "Provider names kept provider-specific." },
  { icon: BadgeCheckIcon, title: "Published", body: "With a link and a review date." },
  { icon: HistoryIcon, title: "Corrected openly", body: "With a dated change note." },
];

/** Section — KEEPING DEFINITIONS ACCURATE (Reviewed by people, updated in the open) */
export default function ReviewProcess() {
  return (
    <section className="w-full bg-[#062A2E] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <Eyebrow tone="dark">Keeping definitions accurate</Eyebrow>
            <SplitText
              as="h2"
              lines={["Reviewed by people, updated in the", "open"]}
              className={`mt-[15px] ${H2_DARK}`}
            />
            <p className={`mt-4 max-w-[700px] ${BODY_DARK}`}>
              <Lines
                lines={[
                  "AI products and provider guidance change often. When a definition changes, we say",
                  "what changed and when.",
                ]}
              />
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3 xl:grid-cols-5">
          {STEPS.map(({ icon: Icon, title, body }, i) => {
            const last = i === STEPS.length - 1;
            return (
              <li key={title}>
                <Reveal delay={i * 60} className="h-full">
                  <div
                    className={`flex h-full flex-col rounded-[18px] border p-6 ${
                      last
                        ? "border-[#1C6E74] bg-[#0F555B]"
                        : "border-white/10 bg-[#0F363A]"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span
                        className={`flex size-11 items-center justify-center rounded-[12px] ${
                          last ? "bg-white/15 text-white" : "bg-[#00C8B8]/15 text-[#00C8B8]"
                        }`}
                      >
                        <Icon className="size-5" />
                      </span>
                      <span className="text-[14px] font-bold text-white/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[19px] font-bold leading-[25.95px] text-white">
                      {title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-6 text-[#B9CFD0]">{body}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
