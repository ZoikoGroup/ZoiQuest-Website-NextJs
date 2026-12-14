import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SPECIMENS = [
  {
    date: "[Date]",
    text: "[Specimen] Record updated · scope narrowed",
    bgClass: "bg-[#E0F4F1]",
  },
  {
    date: "[Date]",
    text: "[Specimen] Record withdrawn · reason stated",
    bgClass: "bg-[#FBF3DF]",
  },
];

/** Section 14 — Change notes (Updates and withdrawals are versioned) */
export default function ChangeNotes() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[588/440] w-full overflow-hidden rounded-[32px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
              <Image
                src="/images/coverage-and-freshness/change-notes-team.png"
                alt="Team reviewing"
                fill
                sizes="(min-width: 1400px) 588px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Change notes
              </p>
              <SplitText
                as="h2"
                lines={["Updates and withdrawals", "are versioned"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                When a record changes or is withdrawn, the note says what and
                when.
              </p>

              <div className="mt-9 flex flex-col gap-3">
                {SPECIMENS.map((item) => (
                  <div
                    key={item.text}
                    className={`flex min-h-[44px] flex-wrap items-center gap-3.5 rounded-[14px] px-4 py-2.5 text-[16px] leading-[20.4px] ${item.bgClass}`}
                  >
                    <span className="font-bold text-[#10535A]">
                      {item.date}
                    </span>
                    <span className="text-[#07282C]">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
