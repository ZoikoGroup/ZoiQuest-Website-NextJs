import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ProtocolBookIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 3.5c-1.35-.9-3.1-1.25-5.25-1.25v9.5c2.15 0 3.9.35 5.25 1.25m0-9.5c1.35-.9 3.1-1.25 5.25-1.25v9.5c-2.15 0-3.9.35-5.25 1.25m0-9.5v9.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TransportNodesIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.25"
        y="2.5"
        width="3.5"
        height="3"
        rx="0.75"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <rect
        x="10.25"
        y="2.5"
        width="3.5"
        height="3"
        rx="0.75"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <rect
        x="6.25"
        y="10.5"
        width="3.5"
        height="3"
        rx="0.75"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M4 5.5v2.25h8V5.5M8 7.75V10.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClientBotIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="3"
        y="4.5"
        width="10"
        height="8.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M8 2v2.5M6 8.25v1M10 8.25v1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SdkCodeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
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

function RuntimeChipIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="4"
        y="4"
        width="8"
        height="8"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M6 2v2M10 2v2M6 12v2M10 12v2M2 6h2M2 10h2M12 6h2M12 10h2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const COMPATIBILITY_ROWS = [
  {
    dimension: "Protocol revision",
    whatStated: "Which MCP specification edition is implemented",
    status: "Not verified",
    evidence: "Conformance results pending",
    Icon: ProtocolBookIcon,
  },
  {
    dimension: "Transport",
    whatStated: "How client and server exchange messages",
    status: "Not verified",
    evidence: "None published",
    Icon: TransportNodesIcon,
  },
  {
    dimension: "Client compatibility",
    whatStated: "Which MCP clients have been tested",
    status: "Not verified",
    evidence: "None published",
    Icon: ClientBotIcon,
  },
  {
    dimension: "SDK language",
    whatStated: "Which languages have a ZoiQuest package",
    status: "Not released",
    evidence: "No verified registry entry",
    Icon: SdkCodeIcon,
  },
  {
    dimension: "Runtime",
    whatStated: "Minimum runtime versions for each SDK",
    status: "Not released",
    evidence: "None published",
    Icon: RuntimeChipIcon,
  },
] as const;

/** Section 05 — COMPATIBILITY (No combination is marked "supported" without tests) */
export default function McpCompatibility() {
  return (
    <section
      id="compatibility"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,520fr)_minmax(0,518fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Compatibility
            </p>

            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              No combination is marked
              <br />
              &ldquo;supported&rdquo; without tests
            </h2>

            <p className="mt-4 max-w-[460px] text-[14.5px] leading-[23px] text-[#51696B] sm:text-[15.5px] sm:leading-[25px]">
              Each row would be backed by continuous-integration results pinned
              to a version. Until those exist, every row says so.
            </p>
          </div>

          <div className="relative aspect-[518/310] w-full overflow-hidden rounded-[20px] bg-[#0A3D44]">
            <Image
              src="/images/mcp/7.png"
              alt="Team members reviewing compatibility test metrics on a laptop"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white shadow-[0_6px_24px_rgba(7,40,44,0.04)] lg:mt-10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="bg-[#062428] text-[12.5px] font-bold leading-[18px] text-white">
                  <th className="w-[22%] px-6 py-4">Dimension</th>
                  <th className="w-[38%] px-6 py-4">What would be stated</th>
                  <th className="w-[18%] px-6 py-4">ZoiQuest status</th>
                  <th className="w-[22%] px-6 py-4">Evidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF3F3] text-[13px] leading-[20px]">
                {COMPATIBILITY_ROWS.map(
                  ({ dimension, whatStated, status, evidence, Icon }) => (
                    <tr
                      key={dimension}
                      className="transition-colors hover:bg-[#F9FCFC]"
                    >
                      <td className="px-6 py-4 font-bold text-[#07282C]">
                        <div className="flex items-center gap-2.5">
                          <Icon />
                          <span>{dimension}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#51696B]">{whatStated}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center rounded-full bg-[#EEF4F4] px-3 py-1 text-[11.5px] font-semibold leading-[16px] text-[#51696B]">
                          {status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#51696B]">{evidence}</td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
