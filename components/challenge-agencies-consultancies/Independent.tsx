import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/challenge-agencies-consultancies/icons/";

const GUARANTEES = [
  "Useful even if you never integrate another product.",
  "ZoikoVertex execution needs a separate, per-client grant.",
  "Distinct subscriptions, entitlements and data boundaries.",
];

function Column({
  brand,
  title,
  steps,
  mint = false,
}: {
  brand: string;
  title: string;
  steps: string[];
  mint?: boolean;
}) {
  return (
    <div
      className={`flex-1 rounded-[18px] border px-6 pb-8 pt-7 ${
        mint
          ? "border-[#BFE6E0] bg-[#E2F7F4]"
          : "border-[#DCE8E8] bg-[#F4F8F8]"
      }`}
    >
      <p
        className={`text-[13.5px] font-bold ${
          mint ? "text-[#07403C]" : "text-[#51696B]"
        }`}
      >
        {brand}
      </p>
      <p className="mt-0.5 text-[18px] font-bold text-[#10535A]">{title}</p>
      <ul className="mt-5 flex flex-col gap-3">
        {steps.map((step) => (
          <li
            key={step}
            className={`rounded-lg border bg-white px-4 py-2 text-[13.5px] text-[#0C2E30] ${
              mint ? "border-[#CFE4E1]" : "border-[#DCE8E8]"
            }`}
          >
            {step}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Section 12 — Independent by design (A research product, per client — on its own) */
export default function Independent() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="mx-auto w-full max-w-[552px]">
              <div className="relative flex flex-col gap-10 sm:flex-row sm:gap-[72px]">
                <Column
                  brand="ZoiQuest"
                  title="Research"
                  steps={[
                    "Per-client context",
                    "Client-ready evidence",
                    "Accountable handoff",
                  ]}
                  mint
                />
                <Column
                  brand="ZoikoVertex"
                  title="Execution"
                  steps={[
                    "Run campaigns",
                    "Governed actions",
                    "Per-client grant",
                  ]}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-1/2 hidden -translate-x-1/2 border-l-2 border-dashed border-[#9CCFCA] sm:block"
                />
                <span className="absolute left-1/2 top-1/2 flex size-[55px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#10535A] ring-4 ring-[#F4F8F8]">
                  <Image
                    src={`${ICON}independent-lock.svg`}
                    alt=""
                    width={25}
                    height={32}
                    unoptimized
                    className="h-[30px] w-auto"
                  />
                  <span className="sr-only">
                    Separate per-client authorization boundary
                  </span>
                </span>
              </div>
              <p className="mt-6 text-center text-[13.5px] text-[#51696B]">
                Commercially independent · separate per-client authorization
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-col gap-4">
              <Eyebrow>Independent by design</Eyebrow>
              <SplitText
                as="h2"
                text="A research product, per client — on its own"
                className={H2}
              />
              <p className="text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                ZoiQuest stands alone as discovery intelligence. Any ZoikoVertex
                handoff is a separate, explicitly authorized grant — made per
                client, never assumed.
              </p>
              <ul className="mt-4 flex flex-col gap-3.5">
                {GUARANTEES.map((text) => (
                  <li
                    key={text}
                    className="flex items-start gap-3 text-[15.5px] leading-[24.8px] text-[#284648]"
                  >
                    <Image
                      src={`${ICON}check-circle.svg`}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-0.5 size-5 shrink-0"
                    />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
