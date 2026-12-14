import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/documentation/";
const ICON = "/images/documentation/icons/";

const STATUS_PILLS = [
  {
    label: "Current",
    icon: "status-current.svg",
    className: "border-[#99DCD4] bg-[#E2F7F4] text-[#0A6B66]",
  },
  {
    label: "Previous",
    icon: "status-previous.svg",
    className: "border-[#D4E2E2] bg-white text-[#0C2E30]",
  },
  {
    label: "Deprecated",
    icon: "status-deprecated.svg",
    className: "border-[#F0DCA0] bg-[#FFF8E1] text-[#7A5A00]",
  },
  {
    label: "Withdrawn",
    icon: "status-withdrawn.svg",
    className: "border-[#F1C4C4] bg-[#FEF2F2] text-[#8A2C2C]",
  },
] as const;

export default function UpgradesDeprecation() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,540px)_1fr] lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white shadow-sm">
              <Image
                src={`${IMG}upgrades-deprecation.webp`}
                alt="Engineers planning upgrades and version transitions safely"
                width={540}
                height={360}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Upgrades &amp; deprecation
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Know what's changing before it changes"
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-[17px] leading-[1.6] text-[#51696B]">
                Every guide carries an explicit lifecycle label so you never
                build on a workflow that is already winding down. Deprecated
                guides stay readable with replacement links until retirement.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {STATUS_PILLS.map((pill) => (
                  <span
                    key={pill.label}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold ${pill.className}`}
                  >
                    <Image
                      src={`${ICON}${pill.icon}`}
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span>{pill.label}</span>
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8">
                <Link
                  href="/release-notes"
                  className="inline-flex h-[48px] items-center gap-2.5 rounded-full border border-[#CBE0E0] bg-white px-6 text-[15px] font-bold text-[#0C2E30] transition-colors hover:border-[#0A6B66] hover:text-[#0A6B66]"
                >
                  <span>Release notes</span>
                  <Image
                    src={`${ICON}btn-release-notes.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
