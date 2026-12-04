import Image from "next/image";

const POINTS = [
  "You're in the answer, but not the cited source.",
  "A specific, observable opportunity to look into.",
  "A starting point for research — not a guarantee.",
];

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.2 2.3 2.3 4.7-4.8" />
    </svg>
  );
}

/** Section 2 — The task (Mentioned, but not the cited source) */
export default function MentionedNotCited() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[112px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_560px] lg:gap-16">
          <div className="flex flex-col items-start">
            <p className="text-xs font-medium tracking-[0.04em] text-[#179C8B]">
              / The task
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl lg:text-[52px] lg:leading-[58px]">
              Mentioned, but not the
              <br />
              cited source
            </h2>
            <p className="mt-5 max-w-[500px] text-base leading-7 text-[#4E6466] sm:text-[17px] sm:leading-[28px]">
              A citation gap is an eligible sampled answer where your brand is
              named in the text, but something else is the attributed source.
              That gap isn&apos;t a verdict — it&apos;s a place to investigate
              whether you could earn the reference.
            </p>

            <ul className="mt-7 flex flex-col gap-3.5">
              {POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-sm leading-6 text-[#4E6466] sm:text-[15px]"
                >
                  <CheckCircleIcon className="size-4 shrink-0 text-[#00C8B8]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-[20px] bg-[#EEF3F3]">
            <Image
              src="/images/find/2.png"
              alt="Researcher studying at a desk with a laptop and open book"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
