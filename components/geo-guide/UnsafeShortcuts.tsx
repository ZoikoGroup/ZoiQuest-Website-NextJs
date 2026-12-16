import { Reveal } from "@/components/home";
import { CheckIcon, XIcon } from "./icons";
import { CONTAINER, CenteredIntro, Lines } from "./ui";

const TACTICS: { tactic: string; reality: string }[] = [
  {
    tactic: "“Add AI schema to get picked.”",
    reality:
      "No special markup is required. Use only markup that matches what’s on the page.",
  },
  {
    tactic: "“Hide prompts in your page.”",
    reality:
      "Hidden instructions are manipulation and can break platform rules.",
  },
  {
    tactic: "“Publish lots of near-duplicate pages.”",
    reality: "Thin copies of the same content help no one.",
  },
  {
    tactic: "“Write fake reviews or testimonials.”",
    reality: "Misleading and often illegal. It erodes trust.",
  },
  {
    tactic: "“This study proves a 40% lift.”",
    reality: "Research results are specific to their test setup.",
  },
  {
    tactic: "“Our tool sees every AI answer.”",
    reality: "No tool can observe all answers for all users.",
  },
];

/** Section 09 — UNSAFE SHORTCUTS (Tactics to avoid) */
export default function UnsafeShortcuts() {
  return (
    <section
      id="unsafe-shortcuts"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <CenteredIntro
          eyebrow="09 · Unsafe shortcuts"
          title="Tactics to avoid"
          lead={
            <Lines
              lines={[
                "Some “GEO hacks” are useless. Others can harm your reputation or break platform",
                "rules.",
              ]}
            />
          }
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-[64px] xl:grid-cols-3">
          {TACTICS.map(({ tactic, reality }, i) => (
            <li key={tactic}>
              <Reveal delay={i * 50} className="h-full">
                <div className="h-full rounded-[20px] border border-[#E3ECEC] bg-white px-6 pb-6 pt-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE7DE] px-2.5 py-1 text-[12px] font-bold text-[#8A3B1C]">
                    <XIcon className="size-3.5" />
                    Avoid
                  </span>
                  <h3 className="mt-3 border-b border-[#E3ECEC] pb-4 text-[18px] font-bold leading-[25px] text-[#0C2E30]">
                    {tactic}
                  </h3>
                  <p className="mt-4 flex items-start gap-2.5 text-[15px] leading-[23px] text-[#51696B]">
                    <CheckIcon className="mt-[3px] size-4 shrink-0 text-[#0A6B66]" />
                    <span>
                      <span className="sr-only">Instead: </span>
                      {reality}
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
