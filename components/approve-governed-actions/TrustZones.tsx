import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ZONES = [
  {
    icon: "/images/approve-governed-actions/icons/zone-public.svg",
    title: "Public page",
    subtitle: "Explanation only.",
    bullets: ["No tenant data", "No approval controls", "Source-safe FAQs"],
    cardClass: "border-white/[0.12] bg-[#133236]",
  },
  {
    icon: "/images/approve-governed-actions/icons/zone-workspace.svg",
    title: "Future tenant workspace",
    subtitle: "Where a signed-in team could review and decide.",
    bullets: ["Deny by default", "Scoped to one tenant", "Audit trail kept"],
    cardClass: "border-[#00C8B8] bg-[#10535A]",
  },
  {
    icon: "/images/approve-governed-actions/icons/zone-vertex.svg",
    title: "ZoikoVertex",
    subtitle: (
      <>
        A separate product that could carry out an
        <br className="hidden min-[1400px]:inline" /> approved action.
      </>
    ),
    bullets: [
      "Its own entitlement",
      "Its own consent and policy",
      "Never inherits approval",
    ],
    cardClass: "border-dashed border-[#F6D28A] bg-transparent",
  },
];

/** Section 08 — ZONES (Three trust zones, three sets of permissions) */
export default function TrustZones() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
              / ZoiQuest ↔ ZoikoVertex
            </p>
            <SplitText
              as="h2"
              text="Three trust zones, three sets of permissions"
              className="mt-[14px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="mt-[15px] max-w-[760px] text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
              Nothing passes between zones on its own. Each has separate
              accounts,
              <br className="hidden lg:inline" /> entitlements, consent and
              policy.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-3">
          {ZONES.map((zone, idx) => (
            <Reveal key={zone.title} delay={idx * 75}>
              <article
                className={`flex h-full min-h-[304px] flex-col rounded-[24px] border p-7 ${zone.cardClass}`}
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#00C8B8]/[0.14]">
                  <Image
                    src={zone.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>

                <h3 className="mt-3.5 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-white">
                  {zone.title}
                </h3>

                <p className="mt-3.5 text-[15px] leading-6 text-white/75">
                  {zone.subtitle}
                </p>

                <ul className="mt-5 flex flex-col gap-2">
                  {zone.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-3 text-[15px] leading-[19.12px] text-white/90"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 shrink-0 rounded-full bg-[#00C8B8]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="relative mt-5 aspect-[1240/280] w-full overflow-hidden rounded-[28px] bg-linear-to-br from-[#0F5058] to-[#07282C]">
            <Image
              src="/images/approve-governed-actions/zones-network-cables.png"
              alt="Network cables close-up"
              fill
              sizes="(min-width: 1440px) 1240px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className="mt-6 flex flex-col items-center gap-4 lg:flex-row">
            <div className="flex h-[88px] w-full flex-1 flex-col justify-center rounded-[18px] border border-white/20 bg-white/[0.06] px-6">
              <p className="text-[17px] font-bold leading-[21.67px] text-white">
                Source-use right
              </p>
              <p className="mt-1.5 text-[14px] leading-[17.85px] text-white/75">
                May we use this data for this purpose?
              </p>
            </div>

            <span
              aria-hidden="true"
              className="shrink-0 text-[32px] font-light leading-[40.8px] text-[#00C8B8]"
            >
              +
            </span>

            <div className="flex h-[88px] w-full flex-1 flex-col justify-center rounded-[18px] border border-white/20 bg-white/[0.06] px-6">
              <p className="text-[17px] font-bold leading-[21.67px] text-white">
                Destination-transfer right
              </p>
              <p className="mt-1.5 text-[14px] leading-[17.85px] text-white/75">
                May it be sent to this destination?
              </p>
            </div>

            <span
              aria-hidden="true"
              className="shrink-0 text-[32px] font-light leading-[40.8px] text-[#00C8B8]"
            >
              =
            </span>

            <div className="flex h-[88px] w-full flex-1 flex-col justify-center rounded-[18px] border border-[#00C8B8] bg-[#00C8B8] px-6">
              <p className="text-[17px] font-bold leading-[21.67px] text-[#07282C]">
                Eligible to proceed
              </p>
              <p className="mt-1.5 text-[14px] leading-[17.85px] text-[#07282C]/80">
                Only when both are present
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
