import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STEPS = [
  {
    number: "01",
    title: "Confirm access",
    description:
      "Check whether an approved API and version exist for your organization — nothing here guarantees one does.",
  },
  {
    number: "02",
    title: "Authenticate",
    description:
      "Use only the credential type documented for your approved version. Never assume OAuth, keys or SSO.",
  },
  {
    number: "03",
    title: "Understand scopes",
    description:
      "A scope is one layer of access; organization, tenant and dataset permissions all apply too.",
  },
  {
    number: "04",
    title: "Read the reference",
    description:
      "Work from the versioned, contract-backed reference — not from examples on this page.",
  },
  {
    number: "05",
    title: "Handle errors",
    description:
      "Expect normalized errors and request IDs; build retries only where the contract defines them.",
  },
];

/** Section 03 — The path to a first call (Five steps, in order) */
export default function FirstCallSteps() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">The path to a first call</span>
            </p>

            <SplitText
              as="h2"
              text="Five steps, in order"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              A safe integration follows the same sequence every time — confirm,
              authenticate,
              <br className="hidden md:inline" /> scope, read, then handle
              failure.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-12 flex max-w-[780px] flex-col lg:mt-[64px]">
          {STEPS.map((step, index) => {
            const isLast = index === STEPS.length - 1;
            return (
              <Reveal key={step.number} delay={index * 60}>
                <div className="flex gap-6 sm:gap-[26px]">
                  <div className="flex flex-col items-center">
                    <span className="flex size-[54px] shrink-0 items-center justify-center rounded-[15px] bg-[#10535A] text-[17px] font-bold leading-[27.2px] text-[#EAFFF9]">
                      {step.number}
                    </span>
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="mt-0.5 w-[2px] flex-1 bg-[#DCE8E8]"
                      />
                    )}
                  </div>

                  <div className={isLast ? "pt-1" : "pb-[34px] pt-1"}>
                    <h3 className="text-[20px] font-bold leading-[21.6px] tracking-[-0.018em] text-[#0C2E30]">
                      {step.title}
                    </h3>
                    <p className="mt-[6px] max-w-[640px] text-[15.5px] leading-[24.8px] text-[#284648]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
