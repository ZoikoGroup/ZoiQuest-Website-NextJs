import Image from "next/image";
import Link from "next/link";
import { SplitText } from "@/components/home";
import { MergeIcon } from "@/components/content-opportunities/icons";
import { PrimaryButton } from "@/components/rank-tracking/ui";
import { GridIcon, LockIcon } from "@/components/technical-site-audits/icons";
import { FileSearchIcon } from "./icons";

const FEATURES = [
  { Icon: GridIcon, title: "Surfaces, separated", text: "Organic, free, paid and AI kept apart." },
  { Icon: LockIcon, title: "Paid needs permission", text: "No CPC or spend from public views." },
  { Icon: MergeIcon, title: "Visibility ≠ revenue", text: "No causal sales attribution implied." },
  { Icon: FileSearchIcon, title: "Evidence, not funnels", text: "Source, market and eligibility shown." },
];

/** Section 1 — Hero (see how commerce discovery works) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#EAF4F3] lg:rounded-b-[80px]">
      <div
        aria-hidden="true"
        className="animate-zq-drift pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full bg-[#00C8B8]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pb-[72px] lg:pt-[120px]">
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_500px] xl:gap-10 min-[1440px]:gap-14">
          <div className="flex flex-col items-start gap-5">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#00B3A4]">
              Market &amp; authority
            </p>
            <SplitText
              as="h1"
              immediate
              lines={["See how commerce", "discovery works", "across search, listing", "and paid surfaces."]}
              className="text-[34px] font-bold leading-[1.04] tracking-[-0.025em] text-[#0C3E42] sm:text-6xl lg:text-[72px] lg:leading-[76px] xl:text-[56px] xl:leading-[1.04] min-[1440px]:text-[72px] min-[1440px]:leading-[76px] lg:[&>span]:whitespace-nowrap"
            />
            <p
              className="animate-zq-fade-up max-w-[580px] text-lg leading-7 text-[#1E4447] sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "260ms" }}
            >
              Connect the questions behind commercial visibility with the
              evidence that can support decisions. Coverage, metrics and access
              vary by source, market and approved release.
            </p>
            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 pt-3"
              style={{ animationDelay: "380ms" }}
            >
              <PrimaryButton href="/#platform">Explore the platform</PrimaryButton>
              <Link
                href="/#data-trust"
                className="inline-flex items-center rounded-full border border-[#0C2E30] px-6 py-3.5 text-base font-semibold leading-[25.6px] text-[#0C2E30] transition-colors hover:bg-white"
              >
                Review Data &amp; Trust
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative h-[300px] w-full max-w-[500px] overflow-hidden rounded-[18px] shadow-[0_30px_60px_-24px_rgba(7,40,44,0.4)] sm:h-[373px]"
            style={{ animationDelay: "200ms" }}
          >
            <Image
              src="/images/commerce-paid-signals/hero-reviewing-documents.webp"
              alt="Person reviewing a printed product list beside a laptop"
              fill
              preload
              sizes="(max-width: 1280px) 100vw, 500px"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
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
