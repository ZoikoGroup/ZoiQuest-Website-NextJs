import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CHECKLIST = [
  "Access is approval-gated — there is no self-serve key.",
  "The real auth method comes from your approved API version.",
  "Everything shown here is a specimen, not a live contract.",
];

/** Section 02 — Before you integrate (Start by checking whether access exists) */
export default function BeforeYouIntegrate() {
  return (
    <section
      id="start-here"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_520px] xl:grid-cols-[591px_593px] xl:justify-between xl:gap-12">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[22.4px]">
                <span className="text-[#00C8B8]">/ </span>
                <span className="text-[#0A6B66]">Before you integrate</span>
              </p>

              <SplitText
                as="h2"
                lines={["Start by checking", "whether access exists"]}
                className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
              />

              <p className="mt-[15px] max-w-[591px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                This page helps you answer four questions before writing any
                code: is there access, how do you authenticate, what do scopes
                mean, and where does approved reference material begin.
              </p>

              <ul className="mt-9 flex flex-col gap-[14px]">
                {CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Image
                      src="/images/api-overview/icons/check-teal.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-[2px] size-5 shrink-0"
                    />
                    <span className="text-[15.5px] leading-[24.8px] text-[#284648]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="overflow-hidden rounded-[16px] border border-[#17525A] bg-[#07282C] shadow-[0_24px_60px_rgba(7,40,44,0.18)]">
              <div className="flex h-[49px] items-center justify-between border-b border-[#124249] bg-[#0A3238] px-4">
                <div className="flex items-center">
                  <div className="flex items-center gap-2">
                    <span className="size-[11px] rounded-full bg-[#E0817C]" />
                    <span className="size-[11px] rounded-full bg-[#E3C57E]" />
                    <span className="size-[11px] rounded-full bg-[#79C7BD]" />
                  </div>
                  <span className="ml-4 text-[12px] leading-[19.2px] text-[#9FC7C2]">
                    request.http
                  </span>
                </div>

                <span className="inline-flex h-6 items-center rounded-full bg-[#6FE3D8] px-[11px] text-[10px] font-bold tracking-[0.06em] text-[#07403C]">
                  SPECIMEN
                </span>
              </div>

              <pre
                tabIndex={0}
                aria-label="Specimen HTTP request showing reserved .example host and placeholder token"
                className="overflow-x-auto px-[22px] py-[22px] font-mono text-[13px] leading-[22.75px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8B8]"
              >
                <code>
                  <span className="text-[#5F8A86]">
                    {"# Illustrative only — not a live endpoint or token\n"}
                  </span>
                  <span className="text-[#6FE3D8]">GET</span>
                  <span className="text-[#CFE6E2]">
                    {" https://api.zoiquest."}
                  </span>
                  <span className="text-[#E2938D]">example</span>
                  <span className="text-[#CFE6E2]">
                    {"/v1/findings?limit=20\n"}
                  </span>
                  <span className="text-[#E3B579]">Authorization</span>
                  <span className="text-[#CFE6E2]">{": Bearer "}</span>
                  <span className="text-[#E2938D]">
                    {"<token-from-your-approved-method>\n"}
                  </span>
                  <span className="text-[#E3B579]">Accept</span>
                  <span className="text-[#CFE6E2]">{": application/json\n"}</span>
                  <span className="text-[#E3B579]">Idempotency-Key</span>
                  <span className="text-[#CFE6E2]">{": "}</span>
                  <span className="text-[#E2938D]">
                    {"<only-if-your-contract-defines-it>"}
                  </span>
                </code>
              </pre>

              <div className="flex items-center gap-[10px] border-t border-[#124249] bg-[#062326]/60 px-4 py-3">
                <Image
                  src="/images/api-overview/icons/specimen-info.svg"
                  alt=""
                  width={12}
                  height={12}
                  unoptimized
                  className="size-3 shrink-0"
                />
                <span className="text-[11.5px] leading-[18.4px] text-[#8FB3AE]">
                  Specimen request · reserved .example host, placeholder token ·
                  confirms no live endpoint
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
