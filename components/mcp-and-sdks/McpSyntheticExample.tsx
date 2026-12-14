import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function CodeBracketsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="m5.5 5.25-2.75 2.75 2.75 2.75m5-5.5 2.75 2.75-2.75 2.75M9.25 3.5l-2.5 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SPECIMEN_JSON = `{
  "method": "tools/call",
  "params": {
    "name": "list_approved_items",
    "arguments": {
      "workspace": "example-workspace",
      "limit": 10
    }
  },
  "_note": "synthetic tenant and test payload"
}`;

/** Section 10 — SYNTHETIC EXAMPLE (What a tool call could look like) */
export default function McpSyntheticExample() {
  return (
    <section
      id="synthetic-example"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="rounded-[24px] bg-[#062428] p-6 text-white shadow-[0_16px_44px_rgba(6,36,40,0.14)] sm:p-10 lg:rounded-[32px] lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,470fr)_minmax(0,560fr)] lg:gap-12">
            <div className="flex flex-col items-start">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / Synthetic example
              </p>

              <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
                What a tool call could
                <br />
                look like
              </h2>

              <p className="mt-4 max-w-[440px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
                A fictional tool with test data, shown to explain the shape of a
                request. It can&apos;t be run, and it doesn&apos;t declare a
                real production tool.
              </p>

              <div className="relative mt-6 aspect-[470/265] w-full overflow-hidden rounded-[18px] bg-[#0A3D44]">
                <Image
                  src="/images/mcp/18.png"
                  alt="Developer inspecting a synthetic JSON tool call payload on a laptop"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="rounded-[18px] border border-white/10 bg-[#0B3237] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#C9DADB]">
                  SPECIMEN · NOT EXECUTABLE
                </span>
                <CodeBracketsIcon />
              </div>

              <pre className="mt-4 overflow-x-auto font-mono text-[12.5px] leading-[20px] text-[#E6F2F2] sm:text-[13px] sm:leading-[21px]">
                <code>{SPECIMEN_JSON}</code>
              </pre>

              <p className="mt-4 border-t border-white/10 pt-3.5 text-[11.5px] leading-[18px] text-[#8FA9AC]">
                Credentials would come from an environment variable such as{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-white">
                  ZOIQUEST_TOKEN
                </code>
                . No value is ever shown.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
