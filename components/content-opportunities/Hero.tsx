import Image from "next/image";
import { SplitText } from "@/components/home";
import { CheckCircleIcon } from "@/components/rank-tracking/icons";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { LayersIcon, LightbulbIcon, ListOrderedIcon } from "@/components/technical-site-audits/icons";

const FEATURES = [
  { Icon: LightbulbIcon, title: "Evidence-led", text: "Opportunities backed by observed signals." },
  { Icon: LayersIcon, title: "Four action types", text: "Create, update, consolidate, answer." },
  { Icon: ListOrderedIcon, title: "Prioritized, not scored", text: "Relevance and evidence — not a black box." },
  { Icon: CheckCircleIcon, title: "Human sign-off", text: "No auto-generation, no auto-publish." },
];

/** Section 1 — Hero (plan content with evidence) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#0A3A3E] lg:rounded-b-[80px]">
      <div
        aria-hidden="true"
        className="animate-zq-drift pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full bg-[#00C8B8]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pb-[72px] lg:pt-[120px]">
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_500px] xl:gap-10 min-[1440px]:gap-16">
          <div className="flex flex-col items-start gap-5">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#8FE0D6]">
              Content &amp; operations
            </p>
            <SplitText
              as="h1"
              immediate
              lines={["Plan content with", "evidence."]}
              className="text-[34px] font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl xl:text-[56px] min-[1440px]:text-[72px] min-[1440px]:leading-[76px] [&>span]:whitespace-nowrap"
            />
            <p
              className="animate-zq-fade-up max-w-[580px] text-lg leading-7 text-[#CFE7E4] sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "260ms" }}
            >
              Bring search intent, AI-answer context and your existing content
              signals together to evaluate real content gaps — and prioritize
              what to do next.
            </p>
            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 pt-3"
              style={{ animationDelay: "380ms" }}
            >
              <PrimaryButton href="#how-it-works">Explore the methodology</PrimaryButton>
              <GhostButton href="/#book-demo">Book a demo</GhostButton>
            </div>
          </div>

          {/* Framed photo */}
          <div
            className="animate-zq-fade-up w-full max-w-[500px] rounded-[22px] border border-white/10 bg-white/[0.05] p-5 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.45)] sm:p-[26px]"
            style={{ animationDelay: "200ms" }}
          >
            <div className="relative h-[300px] overflow-hidden rounded-[14px] sm:h-[390px]">
              <Image
                src="/images/content-opportunities/hero-analyst-reviewing-report.webp"
                alt="Analyst reviewing a printed report at a desk while a colleague looks on"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 448px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-2 lg:mt-[68px] lg:grid-cols-4 lg:gap-8 lg:pt-12">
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
