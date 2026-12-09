import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ACCESSIBLE_POINTS = [
  "Facets and sort are operable by keyboard.",
  "Connector state is conveyed in text, not just color.",
  "Status changes are announced to assistive technology.",
  "Content reflows at 200% zoom and 320px width.",
];

/** Section 12 — Readable by everyone (Browse, filter and decide any way) */
export default function AccessibleCatalog() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="relative aspect-[592/444] w-full overflow-hidden rounded-[18px]">
              <Image
                src="/images/integration-catalog/accessible-catalog.png"
                alt="An accessible catalog"
                fill
                sizes="(min-width: 1280px) 592px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[22.4px]">
                <span className="text-[#00C8B8]">/ </span>
                <span className="text-[#0A6B66]">Readable by everyone</span>
              </p>

              <SplitText
                as="h2"
                lines={["Browse, filter and decide", "any way"]}
                className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
              />

              <p className="mt-[15px] max-w-[592px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                A catalog that only works with a mouse excludes real users.
                Search, facets, sort, status and detail here are built for
                keyboard and assistive technology, with state announced in text
                — not signalled by color alone.
              </p>

              <ul className="mt-9 flex flex-col gap-[14px]">
                {ACCESSIBLE_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Image
                      src="/images/integration-catalog/icons/check-teal.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-[2px] size-5 shrink-0"
                    />
                    <span className="text-[15.5px] leading-[24.8px] text-[#284648]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
