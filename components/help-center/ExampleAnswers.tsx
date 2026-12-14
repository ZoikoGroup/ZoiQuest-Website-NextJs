import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ANSWERS = [
  {
    eyebrow: "ACCOUNT ACCESS",
    title: "Can't access my account",
    description: "Read-only checks, then the official recovery route.",
    isSecurity: false,
  },
  {
    eyebrow: "SEARCH & DISCOVERY",
    title: "A result is missing or stale",
    description: "Clear filters, compare timestamps, read coverage notes.",
    isSecurity: false,
  },
  {
    eyebrow: "CONNECTORS",
    title: "A source shows unavailable",
    description: "Check permissions and scope; never share keys.",
    isSecurity: false,
  },
  {
    eyebrow: "SECURITY",
    title: "Something looks suspicious",
    description:
      "Stop, don't share secrets, report through the security route.",
    isSecurity: true,
  },
] as const;

export default function ExampleAnswers() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[638px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / First answers in progress
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Four answers we're writing first"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[494px] text-[17px] leading-[1.65] text-[#51696B]">
              Each one is a draft until its owner signs off the steps, scope and
              support route.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ANSWERS.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <article
                className={`flex h-full flex-col gap-2.5 rounded-[18px] border bg-white p-[22px] ${
                  item.isSecurity ? "border-[#F2C9B5]" : "border-[#E3ECEC]"
                }`}
              >
                <p
                  className={`text-[12px] font-bold uppercase tracking-[0.1em] ${
                    item.isSecurity ? "text-[#8A3A12]" : "text-[#0A6B66]"
                  }`}
                >
                  {item.eyebrow}
                </p>
                <h3 className="text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-[#51696B]">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
