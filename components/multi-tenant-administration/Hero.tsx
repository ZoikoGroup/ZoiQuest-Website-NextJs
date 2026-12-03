import Image from "next/image";
import { SplitText } from "@/components/home";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { GridIcon, LockIcon } from "@/components/technical-site-audits/icons";

const FEATURES = [
  { Icon: ShieldCheckIcon, title: "Tenant isolation", text: "Boundaries that don't blur." },
  { Icon: LockIcon, title: "Server-side authz", text: "UI visibility is not a grant." },
  { Icon: GridIcon, title: "Distinct dimensions", text: "No automatic one-to-one mapping." },
  { Icon: FileSearchIcon, title: "Evidence-gated", text: "Claims backed by documentation." },
];

/** Section 1 — Hero (govern workspaces without blurring tenant boundaries) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#0A3A3E] lg:rounded-b-[80px]">
      <Image
        src="/images/multi-tenant-administration/hero-background-team-meeting.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#0A3A3E]/70" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pb-[72px] lg:pt-[120px]">
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_500px] xl:gap-10 min-[1440px]:gap-14">
          <div className="flex flex-col items-start gap-5">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#8FE0D6]">
              Workspace governance · Multi-tenant administration
            </p>
            <SplitText
              as="h1"
              immediate
              lines={["Govern workspaces", "without blurring", "tenant boundaries."]}
              className="text-[34px] font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px] lg:leading-[76px] xl:text-[56px] xl:leading-[1.04] min-[1440px]:text-[72px] min-[1440px]:leading-[76px] lg:[&>span]:whitespace-nowrap"
            />
            <p
              className="animate-zq-fade-up max-w-[580px] text-lg leading-7 text-[#CFE7E4]"
              style={{ animationDelay: "260ms" }}
            >
              Understand how organization, tenant, workspace, brand and market
              relate — and how access is meant to be decided — before anyone
              writes a line of policy.
            </p>
            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 pt-3"
              style={{ animationDelay: "380ms" }}
            >
              <PrimaryButton href="/#book-demo">Talk to sales</PrimaryButton>
              <GhostButton href="/#data-trust">Review Data &amp; Trust</GhostButton>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative h-[300px] w-full max-w-[500px] overflow-hidden rounded-[18px] border border-white/20 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.5)] sm:h-[373px]"
            style={{ animationDelay: "200ms" }}
          >
            <Image
              src="/images/multi-tenant-administration/hero-enterprise-team.webp"
              alt="Three business colleagues smiling outside an office, one holding a laptop"
              fill
              sizes="(max-width: 1280px) 100vw, 500px"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8 lg:pt-12">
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
