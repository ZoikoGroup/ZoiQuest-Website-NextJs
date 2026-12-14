"use client";

import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SELECT_FIELDS = [
  { label: "Market A", value: "[Choose a market]" },
  { label: "Market B", value: "[Choose a market]" },
  { label: "Language A", value: "[Explicit variant]" },
  { label: "Language B", value: "[Explicit variant]" },
];

const SURFACES = ["Traditional search", "Observed AI answers"] as const;
const DEVICES = ["Desktop", "Mobile", "Other"] as const;
const METRIC_FAMILIES = [
  "Ranking",
  "Demand index",
  "Mentions",
  "Citations",
  "Traffic class",
] as const;

/** Section 04 — CONSOLE (Choose every variable, on purpose) */
export default function ComparisonConsole() {
  const [surface, setSurface] =
    useState<(typeof SURFACES)[number]>("Traditional search");
  const [device, setDevice] = useState<(typeof DEVICES)[number]>("Desktop");
  const [family, setFamily] =
    useState<(typeof METRIC_FAMILIES)[number]>("Ranking");

  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[780px] flex-col items-center gap-[14.9px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Set up a comparison
            </p>
            <SplitText
              as="h2"
              text="Choose every variable, on purpose"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Nothing is assumed. Each control is set on its own, and a missing
              choice disables
              <br className="hidden md:inline" /> the comparison.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div
            aria-label="Illustrative comparison setup, not connected to data"
            className="mt-12 flex flex-col gap-6 rounded-[28px] border border-[#DCE8E8] bg-white p-6 shadow-[0_24px_60px_0_rgba(7,40,44,0.08)] sm:p-9 lg:mt-16"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[21px] font-bold leading-[26.77px] text-[#07282C]">
                Comparison setup
              </h3>
              <span className="inline-flex h-[27px] items-center rounded-full bg-[#E0F4F1] px-[11px] text-[12px] font-bold leading-[15.3px] text-[#0A766F]">
                Specimen
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SELECT_FIELDS.map((field) => (
                <div key={field.label} className="flex flex-col gap-2">
                  <span className="text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-[#4A5F62]">
                    {field.label}
                  </span>
                  <div className="flex h-[49px] items-center rounded-[12px] border border-[#DCE8E8] bg-[#F4F8F8] px-[17px] text-[15px] leading-[19.12px] text-[#4A5F62]">
                    {field.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-[#4A5F62]">
                  Search surface
                </span>
                <div className="grid h-[47px] grid-cols-2 overflow-hidden rounded-[12px] border border-[#DCE8E8] bg-[#F4F8F8]">
                  {SURFACES.map((item, idx) => {
                    const active = surface === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSurface(item)}
                        className={`flex cursor-pointer items-center justify-center px-3 text-center text-[15px] font-semibold leading-[19.12px] transition-colors ${
                          idx > 0 ? "border-l border-[#DCE8E8]" : ""
                        } ${
                          active
                            ? "bg-[#10535A] text-white"
                            : "text-[#4A5F62] hover:bg-white/60"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-[#4A5F62]">
                  Device
                </span>
                <div className="grid h-[47px] grid-cols-3 overflow-hidden rounded-[12px] border border-[#DCE8E8] bg-[#F4F8F8]">
                  {DEVICES.map((item, idx) => {
                    const active = device === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setDevice(item)}
                        className={`flex cursor-pointer items-center justify-center px-2 text-center text-[15px] font-semibold leading-[19.12px] transition-colors ${
                          idx > 0 ? "border-l border-[#DCE8E8]" : ""
                        } ${
                          active
                            ? "bg-[#10535A] text-white"
                            : "text-[#4A5F62] hover:bg-white/60"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-[#4A5F62]">
                  Date window
                </span>
                <div className="flex h-[49px] items-center rounded-[12px] border border-[#DCE8E8] bg-[#F4F8F8] px-[17px] text-[15px] leading-[19.12px] text-[#4A5F62]">
                  [Same start] to [same end] · [calendar · zone]
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-[#4A5F62]">
                  Metric family
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {METRIC_FAMILIES.map((item) => {
                    const active = family === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setFamily(item)}
                        className={`inline-flex h-10 cursor-pointer items-center rounded-full border px-[15px] text-[14px] font-semibold leading-[17.85px] transition-colors ${
                          active
                            ? "border-[#9FDCD4] bg-[#E0F4F1] text-[#10535A]"
                            : "border-[#DCE8E8] bg-[#F4F8F8] text-[#4A5F62] hover:border-[#9FB6B8]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="text-[14px] leading-[17.85px] text-[#4A5F62]">
              Illustrative. Unknown device disables comparison, and asymmetric
              periods are marked incomparable.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
