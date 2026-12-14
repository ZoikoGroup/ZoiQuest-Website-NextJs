import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ROLES = [
  {
    image: "/images/source-provenance/practice-evaluator.png",
    alt: "An evaluator reviewing evidence",
    caption: "Evaluators trace a statement to its source family",
  },
  {
    image: "/images/source-provenance/practice-reviewer.png",
    alt: "A reviewer checking rights",
    caption: "Reviewers confirm rights before anything is shown",
  },
  {
    image: "/images/source-provenance/practice-privacy.png",
    alt: "A privacy lead examining isolation",
    caption: "Privacy leads verify private data stays isolated",
  },
];

/** Section 14 — Trust, in practice (Evidence people can actually interrogate) */
export default function TrustPractice() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#0A6B66]">
              / Trust, in practice
            </p>
            <SplitText
              as="h2"
              lines={["Evidence people can actually", "interrogate"]}
              className="mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[650px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Provenance is only useful if real teams — evaluators, reviewers
              and privacy leads — can read it, question it and act on it with
              confidence.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-3">
          {ROLES.map((item, idx) => (
            <Reveal key={item.caption} delay={idx * 75}>
              <figure className="relative h-[222px] w-full overflow-hidden rounded-[16px] border border-[#DCE8E8] bg-[#F4F8F8]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 401px, 100vw"
                  className="object-cover"
                />
                <figcaption
                  className="absolute inset-x-0 bottom-0 px-4 pb-4 pt-6 text-[13px] font-semibold leading-[20.8px] text-white"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 0%, rgba(7, 40, 44, 0.76) 100%)",
                  }}
                >
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
