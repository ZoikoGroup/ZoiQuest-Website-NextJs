import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 06 — Examples (What a request could look like) */
export default function ExampleRequest() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Examples</span>
            </p>

            <SplitText
              as="h2"
              lines={["What a request could look", "like"]}
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              The following request is illustrative and does not identify a live
              <br className="hidden md:inline" /> endpoint, token or payload.
              Treat it as shape, not contract.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-16 overflow-hidden rounded-[16px] border border-[#17525A] bg-[#07282C] shadow-[0_24px_60px_rgba(7,40,44,0.18)]">
            <div className="flex h-[49px] items-center justify-between border-b border-[#124249] bg-[#0A3238] px-4">
              <div className="flex items-center">
                <div className="flex items-center gap-2">
                  <span className="size-[11px] rounded-full bg-[#E0817C]" />
                  <span className="size-[11px] rounded-full bg-[#E3C57E]" />
                  <span className="size-[11px] rounded-full bg-[#79C7BD]" />
                </div>
                <span className="ml-4 text-[12px] leading-[19.2px] text-[#9FC7C2]">
                  findings-search.http
                </span>
              </div>

              <span className="inline-flex h-6 items-center rounded-full bg-[#6FE3D8] px-[11px] text-[10px] font-bold tracking-[0.06em] text-[#07403C]">
                SPECIMEN
              </span>
            </div>

            <pre
              tabIndex={0}
              aria-label="Illustrative API search request and response specimen"
              className="overflow-x-auto px-[22px] py-[22px] font-mono text-[13px] leading-[22.75px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8B8]"
            >
              <code>
                <span className="text-[#5F8A86]">
                  {"# Specimen — illustrative shape only, no live endpoint\n"}
                </span>
                <span className="text-[#6FE3D8]">POST</span>
                <span className="text-[#CFE6E2]">
                  {" https://api.zoiquest."}
                </span>
                <span className="text-[#E2938D]">example</span>
                <span className="text-[#CFE6E2]">
                  {"/v1/findings:search\n"}
                </span>
                <span className="text-[#E3B579]">Authorization</span>
                <span className="text-[#CFE6E2]">{": Bearer "}</span>
                <span className="text-[#E2938D]">{"<redacted>\n"}</span>
                <span className="text-[#E3B579]">Content-Type</span>
                <span className="text-[#CFE6E2]">{": application/json\n\n"}</span>
                <span className="text-[#CFE6E2]">{"{\n  "}</span>
                <span className="text-[#E3B579]">{'"query"'}</span>
                <span className="text-[#CFE6E2]">{": "}</span>
                <span className="text-[#E3B579]">{'"example query"'}</span>
                <span className="text-[#CFE6E2]">{",\n  "}</span>
                <span className="text-[#E3B579]">{'"scope"'}</span>
                <span className="text-[#CFE6E2]">{": "}</span>
                <span className="text-[#E3B579]">{'"read:example"'}</span>
                <span className="text-[#CFE6E2]">{",\n  "}</span>
                <span className="text-[#E3B579]">{'"page"'}</span>
                <span className="text-[#CFE6E2]">{": { "}</span>
                <span className="text-[#E3B579]">{'"limit": 20 }'}</span>
                <span className="text-[#CFE6E2]">{"\n}\n\n"}</span>
                <span className="text-[#5F8A86]">
                  {"# Illustrative response\n"}
                </span>
                <span className="text-[#7F9C98]">
                  {"200 OK · application/json\n"}
                </span>
                <span className="text-[#CFE6E2]">{"{\n  "}</span>
                <span className="text-[#E3B579]">{'"data"'}</span>
                <span className="text-[#CFE6E2]">{": [ "}</span>
                <span className="text-[#7F9C98]">{"/* … */"}</span>
                <span className="text-[#CFE6E2]">{" ],\n  "}</span>
                <span className="text-[#E3B579]">{'"page"'}</span>
                <span className="text-[#CFE6E2]">{": { "}</span>
                <span className="text-[#E3B579]">{'"next"'}</span>
                <span className="text-[#CFE6E2]">{": "}</span>
                <span className="text-[#E3B579]">{'"<cursor>"'}</span>
                <span className="text-[#CFE6E2]">{" }\n}"}</span>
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
                Specimen only · reserved .example host, redacted token · real
                shape comes from your versioned contract
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
