import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ZONES = [
  {
    icon: "/images/identify-keyword-gaps/icons/boundary-public.svg",
    badge: "Open to everyone",
    title: "Public explanation",
    description: (
      <>
        This page. It shows no customer site,
        <br className="hidden min-[1400px]:inline" /> inventory or secret keys.
      </>
    ),
    cardClass: "border-[#DCE8E8] bg-white",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/boundary-private.svg",
    badge: "Separate access",
    title: "Private ZoiQuest research",
    description: (
      <>
        Authorized research on your own data, with its
        <br className="hidden min-[1400px]:inline" /> own access and consent.
      </>
    ),
    cardClass:
      "border-[#10535A] bg-white shadow-[0_24px_50px_0_rgba(7,40,44,0.10)]",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/boundary-optional.svg",
    badge: "Optional",
    title: "Optional ZoikoVertex",
    description: (
      <>
        A separate service that needs its own grant,
        <br className="hidden min-[1400px]:inline" /> policy and approval.
      </>
    ),
    cardClass: "border-dashed border-[#DCE8E8] bg-white",
  },
];

/** Section 13 — BOUNDARIES (This page explains. Your account acts.) */
export default function Boundaries() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Public, private and optional
            </p>
            <SplitText
              as="h2"
              text="This page explains. Your account acts."
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="mt-[15px] max-w-[760px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Reading is public. Private research and any optional action are
              separately
              <br className="hidden lg:inline" /> governed.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-6 lg:mt-16 lg:grid-cols-[1fr_40px_1fr_40px_1fr] lg:gap-0">
          {ZONES.map((zone, idx) => (
            <div key={zone.title} className="contents">
              <Reveal delay={idx * 75}>
                <article
                  className={`flex h-full min-h-[252px] flex-col rounded-[24px] border px-7 pb-8 pt-[33px] ${zone.cardClass}`}
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image
                      src={zone.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <span className="mt-3.5 inline-flex h-[25px] w-fit items-center rounded-full bg-[#E0F4F1] px-3 text-[12px] font-bold leading-[15.3px] text-[#10535A]">
                    {zone.badge}
                  </span>

                  <h3 className="mt-3.5 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {zone.title}
                  </h3>

                  <p className="mt-3.5 text-[15px] leading-6 text-[#4A5F62]">
                    {zone.description}
                  </p>
                </article>
              </Reveal>

              {idx < ZONES.length - 1 && (
                <div className="flex items-center justify-center">
                  <Image
                    src="/images/identify-keyword-gaps/icons/boundary-arrow.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px] rotate-90 lg:rotate-0"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
