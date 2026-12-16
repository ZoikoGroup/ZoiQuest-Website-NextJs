import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { ArrowRightIcon, CheckIcon } from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const CHECKS = [
  "The main question is answered in the first lines",
  "Claims link to original, dated sources",
  "Limits and uncertainty are stated",
  "Headings match real reader questions",
  "The page is public, crawlable and indexable",
  "Any markup matches visible content",
  "Brand and product facts are consistent everywhere",
  "You track citations and visits separately",
];

/**
 * Section — QUICK SELF-CHECK (Eight questions to ask about your page)
 * Plain native checkboxes: nothing is stored, so no client state is needed.
 */
export default function SelfCheck() {
  return (
    <section
      id="self-check"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[518px_1fr] xl:gap-16`}
      >
        <div>
          <Reveal>
            <Eyebrow>Quick self-check</Eyebrow>
            <SplitText
              as="h2"
              lines={["Eight questions to ask", "about your page"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Tick them off as you go. Nothing is saved or sent. A full checklist",
                  "with evidence notes is in our checklists.",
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
            <div className="relative mt-6 aspect-[518/291] w-full max-w-[518px] overflow-hidden rounded-[20px]">
              <Image
                src="/images/aeo-guide/self-check-team.webp"
                alt="Three colleagues laughing together while reviewing work on a tablet"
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
                    htmlFor={`aeo-self-check-${i}`}
                    className="flex cursor-pointer items-center gap-4 py-[14px]"
                  >
                    <span className="relative flex size-5 shrink-0">
                      <input
                        id={`aeo-self-check-${i}`}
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
