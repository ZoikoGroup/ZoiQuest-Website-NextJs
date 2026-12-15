import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const GUARANTEES = [
  {
    text: "A fixed ID and version number",
    icon: "/images/tools-templates/icons/inside-check-1.svg",
  },
  {
    text: "Clear terms for reuse and attribution",
    icon: "/images/tools-templates/icons/inside-check-2.svg",
  },
  {
    text: "A review date and the sources behind it",
    icon: "/images/tools-templates/icons/inside-check-3.svg",
  },
];

const BRIEF_FIELDS = [
  { name: "Who will search", req: "Required", isOptional: false },
  { name: "Problem the page solves", req: "Required", isOptional: false },
  { name: "Page role in the site", req: "Required", isOptional: false },
  { name: "Sources to cite", req: "Required", isOptional: false },
  { name: "Content outline", req: "Required", isOptional: false },
  { name: "Structured data fit", req: "Optional", isOptional: true },
  { name: "Accessibility review", req: "Required", isOptional: false },
  { name: "Owner & review date", req: "Required", isOptional: false },
];

const BRIEF_FORMATS = [
  {
    name: "Online worksheet (HTML)",
    icon: "/images/tools-templates/icons/fmt-html-small.svg",
    status: "In review",
    pending: true,
  },
  {
    name: "Print version",
    icon: "/images/tools-templates/icons/fmt-print-small.svg",
    status: "In review",
    pending: true,
  },
  {
    name: "Word (.docx)",
    icon: "/images/tools-templates/icons/fmt-word-small.svg",
    status: "Not yet available",
    pending: false,
  },
];

/** Section 05 — Inside a template (Everything you need before you start) */
export default function InsideTemplate() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[465px_1fr] lg:gap-8 min-[1400px]:grid-cols-[498px_678px] min-[1400px]:justify-between">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Inside a template
              </p>

              <SplitText
                as="h2"
                lines={["Everything you need", "before you start"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />

              <p className="mt-4 text-[15px] leading-[24px] tracking-normal text-[#51696B] min-[1400px]:text-[17px] lg:leading-[28.05px]">
                <span className="xl:whitespace-nowrap">
                  Each template page lists its purpose, fields, formats,
                  version,
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  owner and terms of use, so you know exactly what you&apos;re
                </span>
                <br className="hidden xl:inline" /> getting.
              </p>

              <ul className="mt-5 flex flex-col gap-3">
                {GUARANTEES.map((g) => (
                  <li key={g.text} className="flex items-center gap-3">
                    <Image
                      src={g.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] shrink-0"
                    />
                    <span className="text-[15px] leading-[20.49px] text-[#0C2E30]">
                      {g.text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-7 aspect-[498/280] w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/images/tools-templates/inside-template.webp"
                  alt="Template structure and specifications preview"
                  fill
                  sizes="(min-width: 1400px) 498px, (min-width: 1024px) 440px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <article className="rounded-[22px] border border-[#E3ECEC] bg-white p-6 shadow-[0_24px_60px_rgba(7,40,44,0.08)] sm:p-[33px]">
              <h3 className="text-[24px] font-extrabold leading-[32.78px] text-[#0C2E30]">
                Content brief
              </h3>

              <div className="mt-4 flex items-start gap-2.5 rounded-[12px] bg-[#E2F7F4] px-4 py-3.5">
                <Image
                  src="/images/tools-templates/icons/target-goal.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="mt-0.5 size-[18px] shrink-0"
                />
                <p className="text-[15px] leading-[20.49px] text-[#0C2E30]">
                  <strong className="font-bold">Outcome:</strong> a sourced
                  outline that a reviewer can fact-check line by line.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <p className="pb-1.5 text-[13px] font-bold leading-[17.76px] tracking-[0.08em] text-[#51696B]">
                    FIELDS
                  </p>
                  <div className="divide-y divide-[#E3ECEC]">
                    {BRIEF_FIELDS.map((field) => (
                      <div
                        key={field.name}
                        className="flex h-10 items-center justify-between gap-3 text-[14px] leading-[19.12px]"
                      >
                        <span className="text-[#0C2E30]">{field.name}</span>
                        <span
                          className={`font-bold ${
                            field.isOptional
                              ? "text-[#51696B]"
                              : "text-[#0A6B66]"
                          }`}
                        >
                          {field.req}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="pb-1.5 text-[13px] font-bold leading-[17.76px] tracking-[0.08em] text-[#51696B]">
                    FORMATS
                  </p>
                  <div className="divide-y divide-[#E3ECEC]">
                    {BRIEF_FORMATS.map((fmt) => (
                      <div
                        key={fmt.name}
                        className="flex min-h-[47px] items-center justify-between gap-2 py-2"
                      >
                        <div className="flex items-center gap-2">
                          <Image
                            src={fmt.icon}
                            alt=""
                            width={16}
                            height={16}
                            unoptimized
                            className="size-4 shrink-0"
                          />
                          <span className="text-[14px] leading-[19.12px] text-[#0C2E30]">
                            {fmt.name}
                          </span>
                        </div>
                        <span
                          className={`inline-flex h-[26px] shrink-0 items-center rounded-full px-2.5 text-[12px] font-bold leading-[16.39px] ${
                            fmt.pending
                              ? "bg-[#FFF4D6] text-[#7A5A00]"
                              : "bg-[#EEF3F3] text-[#51696B]"
                          }`}
                        >
                          {fmt.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-start gap-2.5 rounded-[12px] bg-[#FFF4D6] px-3.5 py-3">
                    <Image
                      src="/images/tools-templates/icons/warn-amber.svg"
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                      className="mt-0.5 size-4 shrink-0"
                    />
                    <p className="text-[12.5px] leading-[19.5px] text-[#5C4300] min-[1400px]:text-[13px]">
                      Don&apos;t prefill search volume or rankings
                      <br className="hidden xl:inline" /> as if they were live
                      facts.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
