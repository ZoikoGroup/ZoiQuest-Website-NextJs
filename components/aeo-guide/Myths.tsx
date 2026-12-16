import { Reveal } from "@/components/home";
import { CheckIcon, XIcon } from "./icons";
import { CONTAINER, CardLines, CenteredIntro } from "./ui";

const MYTHS: { myth: string; reality: string[] }[] = [
  {
    myth: '"An llms.txt file is required."',
    reality: [
      "Google says it isn't needed for its AI search",
      "features. Other providers have their own",
      "guidance.",
    ],
  },
  {
    myth: '"Special AI schema gets you cited."',
    reality: [
      "Google says no special markup is needed. Use",
      "only markup that matches your visible content.",
    ],
  },
  {
    myth: '"Split pages into tiny chunks."',
    reality: [
      "Write naturally for readers. Google advises",
      "against forced micro-chunking.",
    ],
  },
  {
    myth: '"Hidden prompts can steer AI answers."',
    reality: ["That's manipulation and can break platform", "rules."],
  },
  {
    myth: '"You can buy a guaranteed citation."',
    reality: ["No one can promise inclusion in an AI answer."],
  },
  {
    myth: '"Being cited means traffic."',
    reality: ["Many people read the answer and never click."],
  },
];

/** Section 07 — MYTHS (Shortcuts that don't work) */
export default function Myths() {
  return (
    <section
      id="myths"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <CenteredIntro
          eyebrow="07 · Myths"
          title="Shortcuts that don’t work"
          lead="Guidance is provider-specific. Where we cite Google, it applies to Google’s features."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-[64px] xl:grid-cols-3">
          {MYTHS.map(({ myth, reality }, i) => (
            <li key={myth}>
              <Reveal delay={i * 50} className="h-full">
                <div className="h-full rounded-[20px] border border-[#E3ECEC] bg-white px-6 pb-6 pt-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE7DE] px-2.5 py-1 text-[12px] font-bold text-[#8A3B1C]">
                    <XIcon className="size-3.5" />
                    Myth
                  </span>
                  <h3 className="mt-3 border-b border-[#E3ECEC] pb-4 text-[18px] font-bold leading-[25px] text-[#0C2E30]">
                    {myth}
                  </h3>
                  <p className="mt-4 flex items-start gap-2.5 text-[15px] leading-[23px] text-[#51696B]">
                    <CheckIcon className="mt-[3px] size-4 shrink-0 text-[#0A6B66]" />
                    <span>
                      <span className="sr-only">Reality: </span>
                      <CardLines lines={reality} />
                    </span>
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
