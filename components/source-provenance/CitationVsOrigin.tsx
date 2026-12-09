import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const POINTS = [
  "A cited link is a reference, not a data origin.",
  "A citation confers no reuse or redistribution right.",
  "The acquisition origin is recorded separately.",
  "The output claim states how it relates to both.",
];

/** Section 12 — A subtle but vital line (A citation is not an origin) */
export default function CitationVsOrigin() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[22.4px]">
                <span className="text-[#00C8B8]">/ </span>
                <span className="text-[#0A6B66]">A subtle but vital line</span>
              </p>
              <SplitText
                as="h2"
                text="A citation is not an origin"
                className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
              />
              <p className="mt-4 max-w-[592px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                A URL cited inside an AI answer is an observed reference — not
                automatically the origin of the underlying data, nor a legal
                basis to reuse it. ZoiQuest is being designed to keep an
                external citation, the real acquisition origin and the output
                claim clearly distinct.
              </p>

              <ul className="mt-9 flex flex-col gap-3.5">
                {POINTS.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Image
                      src="/images/source-provenance/icons/check-teal.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="size-5 shrink-0"
                    />
                    <span className="text-[15.5px] leading-[24.8px] text-[#284648]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="relative aspect-[592/444] w-full overflow-hidden rounded-[18px] bg-[#07282C]">
              <Image
                src="/images/source-provenance/citation-vs-origin.png"
                alt="A citation versus a data origin"
                fill
                sizes="(min-width: 1400px) 592px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
