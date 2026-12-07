import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PEERS = [
  {
    icon: "/images/improve-local-presence/icons/peer-business-type.svg",
    title: "Business type",
    text: "Same kind of place.",
  },
  {
    icon: "/images/improve-local-presence/icons/peer-footprint.svg",
    title: "Footprint",
    text: "Comparable geography.",
  },
  {
    icon: "/images/improve-local-presence/icons/peer-surface.svg",
    title: "Surface",
    text: "The same kind of result.",
  },
];

const BANDS = [
  {
    label: "Fresh",
    bg: "bg-[#00C8B8]",
    text: "text-[#07282C]",
    span: "md:flex-[470]",
  },
  {
    label: "Aging",
    bg: "bg-[#E9C87A]",
    text: "text-[#4A3606]",
    span: "md:flex-[353]",
  },
  {
    label: "Stale, downgraded",
    bg: "bg-[#C9D3D4]",
    text: "text-[#4A5F62]",
    span: "md:flex-[353]",
  },
];

/** Section 09 — PEERS + FRESHNESS (Compare like with like, and only while it’s fresh) */
export default function PeersFreshness() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Fair comparison &amp; freshness
            </p>
            <SplitText
              as="h2"
              text="Compare like with like, and only while it’s fresh"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[740px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Peers must match on business type, geographic footprint and
              surface. Older
              <br className="hidden md:inline" /> evidence is visibly downgraded.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-16">
          {PEERS.map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <div className="flex h-full min-h-[171px] flex-col rounded-[20px] border border-[#DCE8E8] bg-white p-[25px]">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>
                <h3 className="mt-3 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-[#4A5F62]">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <div className="mt-12 flex flex-col gap-[18px] rounded-[24px] bg-[#F4F8F8] p-6 sm:px-8 sm:py-7 lg:mt-16">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[19px] font-bold leading-[24.23px] text-[#07282C]">
                Evidence freshness
              </h3>
              <p className="text-[14px] leading-[17.85px] text-[#4A5F62]">
                Capture time, time zone, holidays and trend caveats stay visible
              </p>
            </div>

            <div className="flex flex-col overflow-hidden rounded-[12px] md:flex-row">
              {BANDS.map((band) => (
                <div
                  key={band.label}
                  className={`flex h-12 items-center px-[18px] text-[14px] font-bold leading-[17.85px] ${band.bg} ${band.text} ${band.span}`}
                >
                  {band.label}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <p className="mt-12 text-[13px] leading-[19.5px] text-[#4A5F62] lg:mt-16">
            No unlicensed competitor names are used anywhere in this guide.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
