import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PEERS = [
  {
    icon: "/images/identify-keyword-gaps/icons/peer-task.svg",
    title: "Task cohort",
    description: "Same job the searcher is doing.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/peer-locale.svg",
    title: "Locale",
    description: "Country and language match.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/peer-time.svg",
    title: "Time period",
    description: "Observed in the same window.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/peer-device.svg",
    title: "Device",
    description: "Same device context.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/peer-source.svg",
    title: "Source eligibility",
    description: "Allowed and consistent sources.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/peer-sample.svg",
    title: "Sample",
    description: "Comparable size and method.",
  },
];

/** Section 08 — PEERS (Fair comparisons, or none) */
export default function ComparablePeers() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-[15px]">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Comparable peers
            </p>
            <SplitText
              as="h2"
              text="Fair comparisons, or none"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[760px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Peer pages are compared only when every dimension below lines
              up.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {PEERS.map((peer, idx) => (
            <Reveal key={peer.title} delay={idx * 55}>
              <article className="flex min-h-[105px] items-start gap-4 rounded-[20px] border border-[#DCE8E8] bg-white p-[25px]">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                  <Image
                    src={peer.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>

                <div>
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {peer.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-6 text-[#4A5F62]">
                    {peer.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <div className="mt-12 flex items-start gap-3.5 rounded-[20px] border border-[#F0D58F] bg-[#FFF6E0] px-7 py-6 sm:items-center lg:mt-16">
            <Image
              src="/images/identify-keyword-gaps/icons/peer-warning.svg"
              alt=""
              width={26}
              height={26}
              unoptimized
              className="mt-0.5 size-[26px] shrink-0 sm:mt-0"
            />
            <p className="text-[16px] leading-6 text-[#5C4207]">
              <strong className="font-bold">Fail closed.</strong> If any
              dimension differs, no comparison is shown, and the page says why.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
