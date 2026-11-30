import Link from "next/link";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ArrowRightIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { ListOrderedIcon, LockIcon, RouteIcon } from "@/components/technical-site-audits/icons";

const CONTROLS = [
  { Icon: LockIcon, title: "SSO & SAML", text: "Federated sign-in for your identity provider." },
  { Icon: RouteIcon, title: "SCIM provisioning", text: "Automated user lifecycle, where supported." },
  { Icon: ShieldCheckIcon, title: "Role-based access", text: "Scoped roles across workspaces and brands." },
  { Icon: ListOrderedIcon, title: "Separation of duties", text: "Author, reviewer and approver kept apart." },
];

/** Section 7 — Identity & access (access controls, as intended design) */
export default function IdentityAccess() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Identity & access"
          title="Access controls, as intended design"
          intro="These describe a proposed governance pattern. Availability depends on confirmed release — we'll share documentation on request rather than imply it's live."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {CONTROLS.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 70}>
              <div className="h-full rounded-[18px] border border-[#DCE8E8] bg-white px-6 pb-6 pt-7">
                <div className="flex items-start justify-between gap-2">
                  <Icon className="size-[22px] text-[#00B3A4]" />
                  <span className="rounded-full bg-[#E3F5F3] px-2.5 py-1 text-[11px] font-semibold text-[#0A6B66]">
                    Proposed
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#0C2E30]">{title}</h3>
                <p className="mt-1 text-[15px] leading-6 text-[#2F4F52]">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <Link
            href="/#security-overview"
            className="mt-8 inline-flex items-center gap-2 text-lg font-semibold text-[#0A6B66] transition-colors hover:text-[#00B3A4]"
          >
            Request security &amp; identity documentation
            <ArrowRightIcon className="size-[18px]" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
