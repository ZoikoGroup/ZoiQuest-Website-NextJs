import Image from "next/image";
import { SplitText } from "@/components/home";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { ListOrderedIcon, LockIcon, NodesIcon } from "@/components/technical-site-audits/icons";

const FEATURES = [
  { Icon: FileSearchIcon, title: "Reports with provenance", text: "Scope, period, rights and method version." },
  { Icon: NodesIcon, title: "Governed workflows", text: "Roles, approvals and reversibility." },
  { Icon: ListOrderedIcon, title: "Decision register", text: "Who decided what, when and why." },
  { Icon: LockIcon, title: "Human in control", text: "No auto-execution of material actions." },
];

/** Section 1 — Hero (make reporting explainable, keep decisions accountable) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#0A3A3E] lg:rounded-b-[80px]">
      <div
        aria-hidden="true"
        className="animate-zq-drift pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full bg-[#00C8B8]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pt-[110px]">
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#8FE0D6]">
            Content &amp; operations
          </p>
          <SplitText
            as="h1"
            immediate
            lines={["Make reporting explainable. Keep", "decisions accountable."]}
            className="text-[34px] font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[length:min(72px,calc((100vw_-_200px)*0.058))] lg:leading-[1.05] lg:[&>span]:whitespace-nowrap"
          />
          <p
            className="animate-zq-fade-up max-w-[880px] text-lg leading-7 text-[#CFE7E4] sm:text-[20px] sm:leading-[32px]"
            style={{ animationDelay: "260ms" }}
          >
            See how ZoiQuest is designed to connect discovery signals,
            documented methods, reviewed recommendations and governed next
            steps — with people in control of material decisions.
          </p>
          <div
            className="animate-zq-fade-up flex flex-wrap items-center justify-center gap-3.5 pt-3"
            style={{ animationDelay: "380ms" }}
          >
            <PrimaryButton href="#operating-loop">Explore the methodology</PrimaryButton>
            <GhostButton href="/#book-demo" withPlay>
              Book a demo
            </GhostButton>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4 lg:gap-8 lg:pt-12">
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

        <div
          className="animate-zq-fade-up relative mt-14 h-[220px] overflow-hidden rounded-t-[18px] sm:h-[280px] lg:mt-16 lg:h-[325px]"
          style={{ animationDelay: "200ms" }}
        >
          <Image
            src="/images/reports-governed-workflows/hero-team-discussion.webp"
            alt="Team discussing work around a table in a bright office"
            fill
            preload
            sizes="(max-width: 1440px) 100vw, 1240px"
            className="object-cover object-top"
          />
          <span className="absolute right-3.5 top-3.5 rounded-full bg-[#0C2E30]/85 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
            Synthetic — not a live AI response
          </span>
        </div>
      </div>
    </section>
  );
}
