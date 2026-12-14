import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/release-notes/";
const ICON = "/images/release-notes/icons/";

const BULLETS = [
  {
    icon: `${ICON}anatomy-id.svg`,
    text: "A permanent ID and link for every release",
  },
  {
    icon: `${ICON}anatomy-rollout.svg`,
    text: "Who it's rolled out to, and who it isn't",
  },
  {
    icon: `${ICON}anatomy-action.svg`,
    text: 'A clear "action needed" flag when it matters',
  },
] as const;

export default function NoteAnatomy() {
  return (
    <section id="anatomy" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[498px_1fr] lg:gap-16">
          <div className="flex min-w-0 flex-col gap-4">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Inside a release note
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Everything you need to decide if it affects you"
              className={H2}
            />
            <Reveal delay={0.08}>
              <p className="text-[17px] leading-[1.65] text-[#51696B]">
                A stable ID, the version, who gets it, what changed and whether
                you need to do anything.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <ul className="mt-2 flex flex-col gap-3">
                {BULLETS.map((item) => (
                  <li key={item.text} className="flex items-center gap-3">
                    <Image
                      src={item.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] shrink-0"
                    />
                    <span className="text-[15px] text-[#0C2E30]">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="relative mt-4 h-[240px] overflow-hidden rounded-[18px] sm:h-[280px]">
                <Image
                  src={`${IMG}anatomy-side.webp`}
                  alt="Inspecting release note structure and scope metadata"
                  fill
                  sizes="(max-width: 1024px) 100vw, 498px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="min-w-0">
            <article className="flex flex-col gap-[18px] rounded-[22px] border border-[#E3ECEC] bg-white p-7 shadow-[0_24px_60px_0_rgba(7,40,44,0.08)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] font-bold tracking-[0.12em] text-[#51696B]">
                  SAMPLE-FEATURE-001 · ILLUSTRATIVE
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2F7F4] px-3 py-1.5 text-[13px] font-bold text-[#0A6B66]">
                  <Image
                    src={`${ICON}label-added.svg`}
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                  />
                  <span>Added</span>
                </span>
              </div>

              <h3 className="text-[22px] font-extrabold leading-snug text-[#0C2E30] sm:text-[24px]">
                Title: ZoiQuest Research 2.4.0:Saved filters for research
                projects
              </h3>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="flex flex-col gap-1 rounded-[10px] bg-[#F4F8F8] p-3">
                  <span className="text-[14px] text-[#51696B]">Shipped</span>
                  <span className="text-[14px] font-bold text-[#0C2E30]">
                    02 Dec 2026
                  </span>
                </div>
                <div className="flex flex-col gap-1 rounded-[10px] bg-[#F4F8F8] p-3">
                  <span className="text-[14px] text-[#51696B]">
                    Rolled out to
                  </span>
                  <span className="text-[14px] font-bold text-[#0C2E30]">
                    Pro and Enterprise in EU and US
                  </span>
                </div>
              </div>

              <p className="text-[15px] leading-[1.6] text-[#51696B]">
                You can now save a set of filters and reuse it across projects.
                Saved filters are visible only to your workspace.
              </p>

              <div className="flex items-center gap-2.5 rounded-[12px] bg-[#E2F7F4] px-3.5 py-3 text-[14px] text-[#0C2E30]">
                <Image
                  src={`${ICON}note-no-action.svg`}
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                  className="size-4 shrink-0"
                />
                <p>
                  <strong className="font-bold">No action needed.</strong> Known
                  limit: up to 25 saved filters.
                </p>
              </div>

              <Link
                href="/documentation"
                className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[#0A6B66] transition-opacity hover:opacity-80"
              >
                <span>How to use saved filters</span>
                <Image
                  src={`${ICON}link-arrow.svg`}
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                />
              </Link>

              <div className="border-t border-[#E3ECEC] pt-4 text-[13px] text-[#51696B]">
                An illustrative layout only. This is not a real ZoiQuest
                release or feature.
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
