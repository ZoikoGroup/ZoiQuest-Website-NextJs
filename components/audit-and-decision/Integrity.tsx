import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const INTEGRITY_CARDS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "Append-only storage",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          New entries are only added, never written over.
        </span>
        <br className="hidden lg:inline" /> Corrections become entries of their
        own.
      </>
    ),
    image: "/images/audit-and-decision/integrity-1.png",
    icon: "/images/audit-and-decision/icons/int-1.svg",
  },
  {
    title: "Hashes & signatures",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Digests and signed batches can reveal
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          tampering, but only with protected keys and an
        </span>
        <br className="hidden lg:inline" /> independent verifier.
      </>
    ),
    image: "/images/audit-and-decision/integrity-2.png",
    icon: "/images/audit-and-decision/icons/int-2.svg",
  },
  {
    title: "Verification state",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Every record shows its verifier, digest status and
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          last check time, and a failed check is shown
        </span>
        <br className="hidden lg:inline" /> openly.
      </>
    ),
    image: "/images/audit-and-decision/integrity-3.png",
    icon: "/images/audit-and-decision/icons/int-3.svg",
  },
];

/** Section 09 — Integrity (A hash string alone doesn't prove integrity) */
export default function Integrity() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Integrity
              </p>

              <SplitText
                as="h2"
                lines={["A hash string alone doesn't", "prove integrity"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[13.5px] leading-[23px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[16px] min-[1400px]:leading-[28.05px] min-[1400px]:tracking-[-0.01em]">
              <span className="lg:whitespace-nowrap">
                These are possible controls, described as proposals. We
                won&apos;t call
              </span>
              <br className="hidden lg:inline" />{" "}
              <span className="lg:whitespace-nowrap">
                records &ldquo;immutable&rdquo; until the storage and
                cryptographic design have
              </span>
              <br className="hidden lg:inline" /> been verified.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-3 min-[1400px]:gap-6">
          {INTEGRITY_CARDS.map((card, index) => (
            <Reveal key={card.title} delay={index * 60}>
              <article className="relative flex min-h-[400px] flex-col justify-end overflow-hidden rounded-[20px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(min-width: 1400px) 397px, (min-width: 1024px) 31vw, 100vw"
                  className="pointer-events-none object-cover"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 25%, rgba(7, 40, 44, 0.95) 68%)",
                  }}
                />

                <div className="relative z-10 p-5 min-[1400px]:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-white/[0.14]">
                      <Image
                        src={card.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-[22px]"
                      />
                    </span>

                    <span className="inline-flex h-[26px] items-center rounded-full bg-[#B7E4DF] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#07282C]">
                      Proposed
                    </span>
                  </div>

                  <h3 className="mt-4 text-[18px] font-bold leading-[24px] text-white min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-[11px] leading-[18.5px] tracking-[-0.015em] text-[#D2E6E6] min-[1400px]:text-[13px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.01em]">
                    {card.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
