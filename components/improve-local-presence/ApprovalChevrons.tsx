import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STEPS = [
  {
    num: "1",
    title: "Proposal",
    text: (
      <>
        A suggested investigation, with
        <br className="hidden lg:inline" /> its provenance.
      </>
    ),
    tag: "In this guide",
    active: true,
    clipClass:
      "lg:[clip-path:polygon(0_0,calc(100%-22px)_0,100%_50%,calc(100%-22px)_100%,0_100%)]",
  },
  {
    num: "2",
    title: "Confirm",
    text: (
      <>
        The owner checks the evidence
        <br className="hidden lg:inline" /> and facts.
      </>
    ),
    tag: "In this guide",
    active: true,
    clipClass:
      "lg:[clip-path:polygon(0_0,calc(100%-22px)_0,100%_50%,calc(100%-22px)_100%,0_100%,22px_50%)]",
  },
  {
    num: "3",
    title: "Authorize",
    text: (
      <>
        A separate, explicit permission
        <br className="hidden lg:inline" /> step.
      </>
    ),
    tag: "Separate",
    active: false,
    clipClass:
      "lg:[clip-path:polygon(0_0,calc(100%-22px)_0,100%_50%,calc(100%-22px)_100%,0_100%,22px_50%)]",
  },
  {
    num: "4",
    title: "Execute",
    text: (
      <>
        Done outside this public route,
        <br className="hidden lg:inline" /> never by it.
      </>
    ),
    tag: "Separate",
    active: false,
    clipClass:
      "lg:[clip-path:polygon(0_0,calc(100%-22px)_0,100%_50%,calc(100%-22px)_100%,0_100%,22px_50%)]",
  },
];

/** Section 12 — APPROVAL CHEVRONS (Recommendation proposed. A person decides.) */
export default function ApprovalChevrons() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / From proposal to action
            </p>
            <SplitText
              as="h2"
              text="Recommendation proposed. A person decides."
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[740px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              An authorized owner must review any business-profile, advertising
              or website
              <br className="hidden md:inline" /> change separately.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-0">
            {STEPS.map((step, i) => (
              <li
                key={step.num}
                className={`flex min-h-[260px] flex-col justify-between rounded-[20px] py-9 lg:rounded-none ${step.clipClass} ${
                  step.active ? "bg-[#E0F4F1]" : "bg-[#F4F8F8]"
                } ${
                  i === 0
                    ? "px-7 lg:pl-7 lg:pr-10"
                    : "px-7 lg:-ml-2.5 lg:pl-11 lg:pr-10"
                }`}
              >
                <div className="flex flex-col">
                  <span
                    className={`flex size-[34px] items-center justify-center rounded-full text-[14px] font-bold leading-[17.85px] text-white ${
                      step.active ? "bg-[#10535A]" : "bg-[#8AA0A2]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <h3 className="mt-3 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-6 text-[#4A5F62]">
                    {step.text}
                  </p>
                </div>

                <span className="mt-6 text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.04em] text-[#10535A]">
                  {step.tag}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
