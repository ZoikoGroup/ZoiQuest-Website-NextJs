import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STATES = [
  {
    name: "Verified",
    dot: "bg-[#2F8F82]",
    description:
      "Signed, tested and live — available to eligible organizations in an approved region.",
  },
  {
    name: "Eligibility-gated",
    dot: "bg-[#CFA24E]",
    description:
      "Real, but limited by organization, plan or region — eligibility is checked before any connection.",
  },
  {
    name: "Invitation-only",
    dot: "bg-[#8597A6]",
    description:
      "Access only by arrangement — not open self-service; request information to learn more.",
  },
  {
    name: "In development",
    dot: "bg-[#B9C3C2]",
    description:
      "Announced or in build — not yet connectable, and never shown with a working action.",
  },
  {
    name: "Not publicly confirmed",
    dot: "bg-[#C4615B]",
    description:
      "No signed public entry exists — shown honestly rather than filled with a placeholder tile.",
  },
];

/** Section 03 — Supported connector states (What each state actually means) */
export default function ConnectorStates() {
  return (
    <section
      id="connector-states"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Supported connector states</span>
            </p>

            <SplitText
              as="h2"
              text="What each state actually means"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              “Available” hides too much. A truthful catalog separates what you
              can use today
              <br className="hidden md:inline" /> from what is conditional,
              private or not ready — each state carries its own promise.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-[14px] lg:mt-[64px]">
          {STATES.map((item, index) => (
            <Reveal key={item.name} delay={index * 50}>
              <div className="grid grid-cols-1 items-center gap-2 rounded-[14px] border border-[#DCE8E8] bg-white px-[23px] py-5 md:grid-cols-[210px_1fr] md:gap-7">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`size-[11px] shrink-0 rounded-full ${item.dot}`}
                  />
                  <span className="text-[15px] font-bold leading-6 text-[#0C2E30]">
                    {item.name}
                  </span>
                </div>

                <p className="text-[15px] leading-[23.25px] text-[#284648]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
