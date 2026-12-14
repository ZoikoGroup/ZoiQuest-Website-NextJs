import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/release-notes/";
const ICON = "/images/release-notes/icons/";

const RULES = [
  {
    icon: `${ICON}security-coordinated.svg`,
    text: "Held back until a coordinated release date",
  },
  {
    icon: `${ICON}security-versions.svg`,
    text: "Affected versions and the fix, clearly stated",
  },
  {
    icon: `${ICON}security-patch.svg`,
    text: 'Never "fixed" without a tested patch',
  },
  {
    icon: `${ICON}security-route.svg`,
    text: "Found an issue? Use the security route, not this page",
  },
] as const;

export default function SecurityUpdates() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Security updates
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Disclosed responsibly, never early"
              className={H2}
            />
            <Reveal delay={0.08}>
              <p className="text-[17px] leading-[1.65] text-[#51696B]">
                Security notes are published only when the fix has shipped and
                the security team approves the wording. They list the affected
                versions and what to do, without details that could help an
                attacker.
              </p>
            </Reveal>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {RULES.map((rule, i) => (
                <Reveal key={rule.text} delay={0.05 * i}>
                  <div className="flex h-full items-start gap-2.5 rounded-[14px] border border-[#E3ECEC] bg-white p-[17px]">
                    <Image
                      src={rule.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="mt-0.5 size-[18px] shrink-0"
                    />
                    <span className="text-[14px] leading-[1.5] text-[#0C2E30]">
                      {rule.text}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-5">
            <div className="relative h-[340px] overflow-hidden rounded-[20px] sm:h-[480px] lg:h-[647px]">
              <Image
                src={`${IMG}security-updates.webp`}
                alt="Security team coordinating fix disclosure"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
