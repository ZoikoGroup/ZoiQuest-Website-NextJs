"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/methodology-notes/";
const ICON = "/images/methodology-notes/icons/";

const FILTER_CONTROLS = [
  { label: "Topic", options: ["All topics"] },
  { label: "Metric family", options: ["All families"] },
  { label: "Version", options: ["Latest published"] },
] as const;

export default function MethodNotesFilter() {
  return (
    <section className="w-full bg-white py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_440px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Method notes
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Nothing published yet, so nothing invented" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#4C6669]">
              A method note appears only alongside a real, approved study. Until
              then, this page explains our approach instead.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {FILTER_CONTROLS.map((ctrl) => (
              <div key={ctrl.label} className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-[0.06em] text-[#51696B]">
                  {ctrl.label}
                </label>
                <div className="relative">
                  <select
                    disabled
                    aria-label={ctrl.label}
                    defaultValue={ctrl.options[0]}
                    className="h-11 w-full appearance-none rounded-[10px] border border-[#D4E2E2] bg-[#F4F8F8] px-4 pr-10 text-sm font-medium text-[#51696B] opacity-80"
                  >
                    {ctrl.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <Image
                    src={`${ICON}faq-chevron.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 rotate-180 opacity-60"
                    aria-hidden="true"
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
            <div className="flex flex-col items-start justify-center rounded-[20px] border border-dashed border-[#C9D9D9] bg-[#F4F8F8] p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-white shadow-sm">
                <Image
                  src={`${ICON}empty-notes.svg`}
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 text-[22px] font-bold leading-[1.25] text-[#0C2E30]">
                No method notes published yet
              </h3>
              <p className="mt-2.5 max-w-[540px] text-[15px] leading-[1.6] text-[#4C6669]">
                Each note will be signed off with its study. We won&apos;t
                publish methods for research that doesn&apos;t exist.
              </p>
              <Link
                href="#anatomy"
                className="mt-6 inline-flex items-center rounded-full border border-[#0A6B66]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A6B66] transition-colors hover:border-[#0A6B66] hover:bg-[#E2F7F4]"
              >
                See what each note will cover
              </Link>
            </div>

            <div className="relative min-h-[260px] overflow-hidden rounded-[20px]">
              <Image
                src={`${IMG}no-notes-yet.webp`}
                alt="Editorial workspace awaiting signed-off research methodology notes"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
