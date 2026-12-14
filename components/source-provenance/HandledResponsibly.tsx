import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SAFEGUARDS = [
  {
    code: "A",
    icon: "/images/source-provenance/icons/handled-no-private.svg",
    title: "No private data",
    description:
      "Private customer material never appears in a public lineage card.",
  },
  {
    code: "B",
    icon: "/images/source-provenance/icons/handled-isolation.svg",
    title: "Object-level isolation",
    description:
      "Non-public inputs are isolated, not merely hidden from view.",
  },
  {
    code: "C",
    icon: "/images/source-provenance/icons/handled-projection.svg",
    title: "Public-safe projection",
    description: "Only fields cleared for public display are ever shown.",
  },
  {
    code: "D",
    icon: "/images/source-provenance/icons/handled-owner.svg",
    title: "Owner-reviewed",
    description:
      "Facts about sources need named- owner evidence before publishing.",
  },
];

/** Section 15 — Handled responsibly (Public-safe by construction) */
export default function HandledResponsibly() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#8FE0D6]">Handled responsibly</span>
            </p>
            <SplitText
              as="h2"
              text="Public-safe by construction"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[755px] text-lg leading-7 text-[#BFE0DC] sm:text-[20px] sm:leading-[32px]">
              Provenance must never leak what it protects. These are design
              commitments for keeping lineage safe to publish.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[54px] lg:grid-cols-4">
          {SAFEGUARDS.map((item, idx) => (
            <Reveal key={item.code} delay={idx * 70}>
              <article className="relative flex h-full min-h-[169px] flex-col rounded-[18px] border border-white/[0.13] bg-white/[0.05] p-[23px]">
                <span className="absolute right-4 top-[18px] text-[13px] font-bold leading-[20.8px] text-[#5E8A86]">
                  {item.code}
                </span>

                <span className="flex size-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#00C8B8]/[0.16]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                    className="size-5"
                  />
                </span>

                <h3 className="mt-3.5 text-[16px] font-bold leading-[17.28px] tracking-[-0.018em] text-white">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[13.5px] leading-[21.6px] text-[#BFE0DC]">
                  {item.description}
                </p>

                {idx < SAFEGUARDS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 top-1/2 hidden h-0.5 w-3.5 -translate-y-1/2 bg-white/20 lg:block"
                  />
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
