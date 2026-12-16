import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { ArrowRightIcon, CheckIcon } from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const CHECKS = [
  "Each key claim has a source and a date",
  "Original findings are clearly labelled as yours",
  "Uncertainty and limits are stated",
  "Authors and organizations are named",
  "Pages are public, accessible and crawlable as intended",
  "Crawler choices are made deliberately, per provider",
  "You’re not using hidden text or fake reviews",
  "Corrections are shown openly, with dates",
];

/**
 * Section 10 — PUBLISHING WELL (Eight checks before you publish)
 * Plain native checkboxes: nothing is stored, so no client state is needed.
 */
export default function PublishingWell() {
  return (
    <section
      id="publishing-well"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[518px_1fr] xl:gap-16`}
      >
        <div>
          <Reveal>
            <Eyebrow>10 · Publishing well</Eyebrow>
            <SplitText
              as="h2"
              lines={["Eight checks before", "you publish"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Keep a list of sources, check you have the rights to what you use,",
                  "present it accessibly and correct mistakes in the open. Nothing",
                  "you tick here is saved.",
                ]}
              />
            </p>
            <Link
              href="/seo-aeo-checklists"
              className="mt-7 inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#10535A] px-[26px] text-[16px] font-bold text-white transition-colors hover:bg-[#0C4449]"
            >
              Full SEO/AEO checklists
              <ArrowRightIcon className="size-[18px] shrink-0" />
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative mt-6 aspect-[518/292] w-full max-w-[518px] overflow-hidden rounded-[20px]">
              <Image
                src="/images/geo-guide/publishing-checklist-team.webp"
                alt="Three colleagues laughing together around a tablet in front of a whiteboard"
                fill
                sizes="(min-width: 1280px) 518px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <fieldset className="rounded-[24px] border border-[#E3ECEC] bg-white px-6 pb-4 pt-6 sm:px-7">
            <legend className="sr-only">My checklist (not saved)</legend>
            <p
              aria-hidden="true"
              className="border-b border-[#E3ECEC] pb-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#51696B]"
            >
              My checklist · Not saved
            </p>
            <ul>
              {CHECKS.map((item, i) => (
                <li
                  key={item}
                  className="border-b border-[#E3ECEC] last:border-b-0"
                >
                  <label
                    htmlFor={`geo-publish-check-${i}`}
                    className="flex cursor-pointer items-center gap-4 py-[14px]"
                  >
                    <span className="relative flex size-5 shrink-0">
                      <input
                        id={`geo-publish-check-${i}`}
                        type="checkbox"
                        className="peer size-5 cursor-pointer appearance-none rounded-[4px] border border-[#9DB3B4] bg-white transition-colors checked:border-[#0A6B66] checked:bg-[#0A6B66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00C8B8]"
                      />
                      <CheckIcon className="pointer-events-none absolute inset-0 m-auto size-3.5 text-white opacity-0 peer-checked:opacity-100" />
                    </span>
                    <span className="text-[15px] leading-[23px] text-[#0C2E30]">
                      {item}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        </Reveal>
      </div>
    </section>
  );
}
