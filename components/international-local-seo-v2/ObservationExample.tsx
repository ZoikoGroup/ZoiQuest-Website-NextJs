import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT_DARK } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

const STEPS = [
  { title: "Declared scope", text: "Query, territory, surface and device are stated up front." },
  { title: "Observed result", text: "Placeholder entries—never a real ranking position." },
  { title: "Source and window", text: "Who supplied it, and when it was collected." },
  { title: "Limits", text: "What the sample can and cannot support." },
];

const FIELDS = [
  ["Query", "[sample query]"],
  ["Territory", "[territory]"],
  ["Surface", "[web result]"],
  ["Device", "[device]"],
];

function Marker({ n, className }: { n: number; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute flex size-7 items-center justify-center rounded-full bg-[#00C8B8] text-xs font-semibold text-[#07332F] ring-4 ring-[#00C8B8]/30 ${className}`}
    >
      {n}
    </span>
  );
}

/** Section 11 — Observation example (read one observation, annotated) */
export default function ObservationExample() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0A3A40] py-20 lg:py-[110px]">
      <Image
        src="/images/international-local-seo-v2/observation-example-background.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#07343A]/80" />

      <div className={`relative ${CONTAINER}`}>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_480px] lg:gap-16">
          <Reveal>
            <div className="flex flex-col gap-4">
              <Eyebrow tone="dark">Observation example</Eyebrow>
              <SplitText as="h2" lines={["Read one observation,", "annotated"]} className={H2_FIT_DARK} />
              <p className="max-w-[680px] text-lg leading-7 text-[#CFE7E4] sm:text-[20px] sm:leading-[32px]">
                A static, non-production sample showing how scope, result, source
                and limits sit together. It uses no real brand, volume, score or
                position.
              </p>
              <ol className="mt-4 flex flex-col gap-5">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="flex items-start gap-4">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#E3F5F3] text-xs font-semibold text-[#0C2E30]">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-white">{s.title}</p>
                      <p className="mt-1 text-[15px] text-[#B8D6D3]">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative mx-3 rounded-[22px] bg-white p-6 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.5)]">
              <Marker n={1} className="-top-3.5 right-6" />
              <Marker n={2} className="-left-3.5 top-[54%]" />
              <Marker n={3} className="-right-3.5 bottom-6" />
              <Marker n={4} className="-bottom-3.5 left-12" />

              <div className="flex items-center justify-between gap-3">
                <p className="text-lg font-bold text-[#0C2E30]">Sample observation</p>
                <span className="rounded-full bg-[#E3F5F3] px-3 py-1 text-[11px] font-semibold text-[#0A6B66]">
                  Non-production
                </span>
              </div>
              <dl className="mt-3 grid grid-cols-[88px_1fr] gap-y-1.5 text-sm">
                {FIELDS.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="text-[#466B6F]">{k}</dt>
                    <dd className="font-semibold text-[#0C2E30]">{v}</dd>
                  </div>
                ))}
              </dl>

              <div aria-hidden="true" className="mt-5 rounded-[14px] border border-[#DCE8E8] bg-[#F4F8F8] p-5">
                <span className="block h-2.5 w-2/3 rounded-full bg-[#9ED9D1]" />
                <span className="mt-2.5 block h-2 w-full rounded-full bg-[#C9E3E0]" />
                <span className="mt-2 block h-2 w-5/6 rounded-full bg-[#C9E3E0]" />
                <span className="mt-6 block h-2.5 w-1/2 rounded-full bg-[#9ED9D1]" />
                <span className="mt-2.5 block h-2 w-3/4 rounded-full bg-[#C9E3E0]" />
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {["[source family]", "[collection window]", "[limits]"].map((c) => (
                  <li key={c} className="rounded-full bg-[#E3F5F3] px-3 py-1 text-xs font-semibold text-[#0C2E30]">
                    {c}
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
