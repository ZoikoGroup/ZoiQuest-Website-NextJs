import Image from "next/image";
import Link from "next/link";
import { SplitText } from "@/components/home";
import { CheckCircleIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { PrimaryButton } from "@/components/rank-tracking/ui";
import { LayersIcon, RouteIcon } from "@/components/technical-site-audits/icons";

const FEATURES = [
  { Icon: LayersIcon, title: "Two products", text: "Distinct entitlements and data rights." },
  { Icon: ShieldCheckIcon, title: "Nothing by default", text: "No automatic data or grant sharing." },
  { Icon: CheckCircleIcon, title: "Granted & reviewed", text: "Consent and approval at each step." },
  { Icon: RouteIcon, title: "Reversible", text: "Grants can be revoked." },
];

/** Section 1 — Hero (turn discovery insight into governed next steps) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#EAF4F3] lg:rounded-b-[80px]">
      <div className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pb-[72px] lg:pt-[110px]">
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_498px] xl:gap-10 min-[1440px]:gap-14">
          <div className="flex flex-col items-start gap-5">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#00B3A4]">
              Governed integrations
            </p>
            <SplitText
              as="h1"
              immediate
              lines={["Turn discovery", "insight into", "governed next", "steps."]}
              className="text-[34px] font-bold leading-[1.04] tracking-[-0.025em] text-[#0C3E42] sm:text-6xl lg:text-[72px] lg:leading-[76px] xl:text-[56px] xl:leading-[1.04] min-[1440px]:text-[72px] min-[1440px]:leading-[76px] lg:[&>span]:whitespace-nowrap"
            />
            <p
              className="animate-zq-fade-up max-w-[590px] text-lg leading-7 text-[#1E4447] sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "260ms" }}
            >
              ZoiQuest explains what search and AI discovery signals mean. Where
              separately authorized and supported, selected decisions may flow
              to ZoikoVertex for reviewed marketing execution.
            </p>
            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 pt-3"
              style={{ animationDelay: "380ms" }}
            >
              <PrimaryButton href="#governed-handoff">See how it works</PrimaryButton>
              <Link
                href="/#book-demo"
                className="inline-flex items-center rounded-full border border-[#0C2E30] px-6 py-3.5 text-base font-semibold leading-[25.6px] text-[#0C2E30] transition-colors hover:bg-white"
              >
                Book a demo
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative h-[300px] w-full max-w-[498px] justify-self-end overflow-hidden rounded-[18px] shadow-[0_30px_60px_-24px_rgba(7,40,44,0.4)] sm:h-[373px]"
            style={{ animationDelay: "200ms" }}
          >
            <Image
              src="/images/zoikovertex-integration/hero-governed-next-steps.webp"
              alt="Person sitting on steps typing on a laptop, seen from above"
              fill
              preload
              sizes="(max-width: 1280px) 100vw, 498px"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          {FEATURES.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3">
              <Icon className="mt-0.5 size-[22px] shrink-0 text-[#00B3A4]" />
              <div>
                <p className="text-[15px] font-semibold leading-6 text-[#0C2E30]">{title}</p>
                <p className="text-[13px] leading-5 text-[#466B6F]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
