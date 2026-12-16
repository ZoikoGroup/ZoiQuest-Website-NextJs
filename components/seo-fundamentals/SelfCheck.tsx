import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { ArrowRightIcon, CheckIcon } from "./icons";
import { BODY_DARK, CONTAINER, Eyebrow, H2_DARK, Lines } from "./ui";

const CHECKS = [
  "Important pages load without a login and return a normal page",
  "No important page is accidentally marked noindex",
  "Each page has a clear, unique title",
  "Each page has one main heading",
  "Key pages are reachable through ordinary links",
  "Images that carry meaning have alt text",
  "Pages work on a phone and when zoomed in",
  "You're checking results in a site-owner tool",
];

/**
 * Section — QUICK SELF-CHECK (Eight basics to check on your own site)
 * Plain native checkboxes: nothing is stored, so no client state is needed.
 */
export default function SelfCheck() {
  return (
    <section
      id="self-check"
      className="w-full scroll-mt-24 bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[518px_1fr] xl:gap-16`}
      >
        <div>
          <Reveal>
            <Eyebrow tone="dark">Quick self-check</Eyebrow>
            <SplitText
              as="h2"
              lines={["Eight basics to check", "on your own site"]}
              className={`mt-[15px] ${H2_DARK}`}
            />
            <p className={`mt-4 ${BODY_DARK}`}>
              <Lines
                lines={[
                  "Tick them off as you check. Nothing is saved or sent anywhere.",
                  "This isn't a scan, just a reminder list.",
                ]}
              />
            </p>
            <Link
              href="/seo-aeo-checklists"
              className="mt-7 inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold text-[#07282C] transition-colors hover:bg-[#19DAC9]"
            >
              Full SEO/AEO checklists
              <ArrowRightIcon className="size-[18px] shrink-0" />
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative mt-6 aspect-[518/291] w-full max-w-[518px] overflow-hidden rounded-[20px]">
              <Image
                src="/images/fundamentals/self-check-site-owner.webp"
                alt="Smiling site owner standing at a desk beside a monitor with reports"
                fill
                sizes="(min-width: 1280px) 518px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <fieldset className="rounded-[24px] border border-white/10 bg-white/[0.05] px-6 pb-4 pt-6 sm:px-7">
            <legend className="sr-only">My checklist (not saved)</legend>
            <p
              aria-hidden="true"
              className="border-b border-white/10 pb-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#8FAEB0]"
            >
              My checklist · Not saved
            </p>
            <ul>
              {CHECKS.map((item, i) => (
                <li
                  key={item}
                  className="border-b border-white/10 last:border-b-0"
                >
                  <label
                    htmlFor={`self-check-${i}`}
                    className="flex cursor-pointer items-center gap-4 py-[14px]"
                  >
                    <span className="relative flex size-5 shrink-0">
                      <input
                        id={`self-check-${i}`}
                        type="checkbox"
                        className="peer size-5 cursor-pointer appearance-none rounded-[4px] border border-white/40 bg-white transition-colors checked:border-[#00C8B8] checked:bg-[#00C8B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5BE3D6]"
                      />
                      <CheckIcon className="pointer-events-none absolute inset-0 m-auto size-3.5 text-[#07282C] opacity-0 peer-checked:opacity-100" />
                    </span>
                    <span className="text-[15px] leading-[23px] text-[#DCE8E9]">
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
