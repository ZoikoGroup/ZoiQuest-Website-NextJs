import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/zoikovertex-integration/icons/";

const RESULT_RECORDS = [
  {
    number: "01",
    title: "Permission",
    description: "The policy said yes.",
    icon: "result-permission.svg",
    highlighted: false,
  },
  {
    number: "02",
    title: "Attempt",
    description: "ZoikoVertex tried to make the change.",
    icon: "result-attempt.svg",
    highlighted: false,
  },
  {
    number: "03",
    title: "Receipt",
    description: "The destination acknowledged the request.",
    icon: "result-receipt.svg",
    highlighted: false,
  },
  {
    number: "04",
    title: "Observed effect",
    description: "Someone confirmed the change is live.",
    icon: "result-observed.svg",
    highlighted: false,
  },
  {
    number: "05",
    title: "Reconciled",
    description: "The records match what happened.",
    icon: "result-reconciled.svg",
    highlighted: true,
  },
] as const;

export default function Results() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_504px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#00C8B8]">
                / Results
              </p>
            </Reveal>
            <h2 className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]">
              <SplitText text='"Approved" isn&apos;t "done"' />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#C9DADB]">
              Five separate records. An approval or an acknowledgement alone
              never gets reported as a completed change.
            </p>
          </Reveal>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {RESULT_RECORDS.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 60}>
              <li
                className={`flex h-full flex-col rounded-[16px] border p-[23px] ${
                  item.highlighted
                    ? "border-[#10535A] bg-[#10535A]"
                    : "border-[#1E4448] bg-[#133236]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-[12px] ${
                      item.highlighted ? "bg-white/14" : "bg-[#1B4A4F]"
                    }`}
                  >
                    <Image
                      src={`${ICON}${item.icon}`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    className={`text-xs font-bold tracking-[0.06em] ${
                      item.highlighted ? "text-[#C5EAEF]" : "text-[#7A9C9F]"
                    }`}
                  >
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-[1.55] ${
                    item.highlighted ? "text-[#DCE6E7]" : "text-[#B4CACD]"
                  }`}
                >
                  {item.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
