import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/security-overview/icons/";

const FAMILIES = [
  {
    icon: `${ICON}family-identity.svg`,
    title: "Identity & access",
    text: "Authentication, roles, object permissions and sessions, each described as a separate control.",
    href: "#identity-access",
  },
  {
    icon: `${ICON}family-data-protection.svg`,
    title: "Data protection",
    text: "Protection in transit and at rest, scoped by data class, plus how keys and secrets are governed.",
    href: "#data-protection",
  },
  {
    icon: `${ICON}family-monitoring.svg`,
    title: "Monitoring & response",
    text: "Audit logging intent, signal triage and incident verification, each kept separate from public communication.",
    href: "#monitoring-response",
  },
  {
    icon: `${ICON}family-secure-dev.svg`,
    title: "Secure development",
    text: "Change review, testing, patching, dependency risk and how vulnerability reports are taken in.",
    href: "#build-supply-recover",
  },
  {
    icon: `${ICON}family-resilience.svg`,
    title: "Resilience & recovery",
    text: "Backup, restoration and availability objectives, defined separately from security assurance.",
    href: "#build-supply-recover",
  },
  {
    icon: `${ICON}family-governance.svg`,
    title: "Governance",
    text: "Who owns each claim, how security and legal reviewers sign off, and when a claim is reviewed again or withdrawn.",
    href: "#governance",
  },
] as const;

export default function ControlFamilies() {
  return (
    <section id="families" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="max-w-[560px]">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Control families
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Six families to evaluate"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.08}>
            <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
              Jump to any family. Each card shows its current status as text.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FAMILIES.map((family, i) => (
            <Reveal key={family.title} delay={0.05 * i}>
              <Link
                href={family.href}
                className="group flex h-full flex-col gap-4 rounded-[18px] border border-[#E3ECEC] bg-white p-[29px] transition-all duration-300 hover:-translate-y-1 hover:border-[#00C8B8]/50 hover:shadow-[0_18px_40px_-14px_rgba(7,40,44,0.1)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex size-12 items-center justify-center rounded-[12px] bg-[#E2F7F4]">
                    <Image
                      src={family.icon}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                  <span className="rounded-full bg-[#FFF4D6] px-2.5 py-1.5 text-[13px] font-bold text-[#7A5A00]">
                    Status: Proposed
                  </span>
                </div>

                <h3 className="text-[19px] font-bold text-[#0C2E30]">
                  {family.title}
                </h3>

                <p className="flex-1 text-[15px] leading-[1.6] text-[#51696B]">
                  {family.text}
                </p>

                <div className="inline-flex items-center gap-2 pt-1 text-[16px] font-bold text-[#0A6B66]">
                  <span>Read more</span>
                  <Image
                    src={`${ICON}link-arrow.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    unoptimized
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
