import Image from "next/image";
import { SplitText } from "@/components/home";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { CompareIcon } from "@/components/rank-tracking/icons";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { GridIcon, LockIcon } from "@/components/technical-site-audits/icons";

const FEATURES = [
  { Icon: GridIcon, title: "Four channels", text: "Organic, AI, free and paid — distinct." },
  { Icon: CompareIcon, title: "Coordinate, not conflate", text: "Align topics; never add metrics." },
  { Icon: FileSearchIcon, title: "Observed vs modeled", text: "Measured, estimated or unavailable." },
  { Icon: LockIcon, title: "No account access", text: "No ad connection on this page." },
];

/** Section 1 — Hero (connect organic discovery and paid signals) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#07282C] lg:rounded-b-[80px]">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundImage: "linear-gradient(160deg, #07282C 0%, #0A3A40 55%, #0C434A 100%)" }}
      />
      <div
        aria-hidden="true"
        className="animate-zq-drift pointer-events-none absolute -right-32 top-10 size-[520px] rounded-full bg-[#00C8B8]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pb-[72px] lg:pt-[120px]">
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_550px] xl:gap-10 min-[1440px]:gap-14">
          <div className="flex flex-col items-start gap-5">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#8FE0D6]">
              Practical search &amp; AI discovery for growing businesses
            </p>
            <SplitText
              as="h1"
              immediate
              lines={["Connect organic", "discovery and paid", "signals."]}
              className="text-[34px] font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px] lg:leading-[76px] xl:text-[56px] xl:leading-[1.04] min-[1440px]:text-[72px] min-[1440px]:leading-[76px] lg:[&>span]:whitespace-nowrap"
            />
            <p
              className="animate-zq-fade-up max-w-[580px] text-lg leading-7 text-[#CFE7E4] sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "260ms" }}
            >
              Understand how search results, AI answers, free commerce listings
              and paid placements fit together — with the method and limits of
              each signal visible.
            </p>
            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 pt-3"
              style={{ animationDelay: "380ms" }}
            >
              <PrimaryButton href="/#platform">Explore the approach</PrimaryButton>
              <GhostButton href="/#methodology">Review methodology</GhostButton>
            </div>
          </div>

          <div
            className="animate-zq-fade-up w-full max-w-[550px] rounded-[24px] border border-white/10 bg-white/[0.05] p-4"
            style={{ animationDelay: "200ms" }}
          >
            <div className="relative h-[340px] overflow-hidden rounded-[18px] sm:h-[558px]">
              <Image
                src="/images/organic-paid-coordination/hero-colleagues-around-laptop.webp"
                alt="Woman on a sofa reviewing a pie chart on a laptop"
                fill
                preload
                sizes="(max-width: 1280px) 100vw, 518px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {FEATURES.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3">
              <Icon className="mt-0.5 size-[22px] shrink-0 text-[#00C8B8]" />
              <div>
                <p className="text-[15px] font-semibold leading-6 text-white">{title}</p>
                <p className="text-[13px] leading-5 text-[#B8D6D3]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
