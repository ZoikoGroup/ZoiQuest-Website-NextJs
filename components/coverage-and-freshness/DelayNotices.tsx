import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const NOTICES = [
  {
    image: "/images/coverage-and-freshness/notice-preliminary.png",
    icon: "/images/coverage-and-freshness/icons/notice-preliminary.svg",
    title: "Preliminary",
    description:
      "Recent observations may change as the source completes collection or backfills earlier periods.",
  },
  {
    image: "/images/coverage-and-freshness/notice-stale.png",
    icon: "/images/coverage-and-freshness/icons/notice-stale.svg",
    title: "Stale or paused",
    description:
      "A threshold was passed, or a source is paused. This is not the same as a service outage.",
  },
  {
    image: "/images/coverage-and-freshness/notice-anomaly.png",
    icon: "/images/coverage-and-freshness/icons/notice-anomaly.svg",
    title: "Anomaly",
    description:
      "A provider outage or backfill affected named periods and metrics.",
  },
];

/** Section 10 — Notices you may see (When data is early, late or affected) */
export default function DelayNotices() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-[15px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
              / Notices you may see
            </p>
            <SplitText
              as="h2"
              text="When data is early, late or affected"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-3">
          {NOTICES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 75}>
              <article className="flex h-full min-h-[421px] flex-col overflow-hidden rounded-[28px] border border-white/[0.12] bg-[#133236]">
                <div className="relative aspect-[398/220] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 400px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-[26px]">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#00C8B8]/[0.16]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <h3 className="mt-2.5 text-[24px] font-bold leading-[31.2px] tracking-[-0.01em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-6 text-white/80">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
