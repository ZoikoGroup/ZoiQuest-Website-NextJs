import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PANELS = [
  {
    icon: "/images/improve-local-presence/icons/boundary-public.svg",
    title: "On this public page",
    cardClass: "border-white/10 bg-[#133236]",
    items: [
      "Explanations and labelled specimens",
      "Source families with review status",
      "No scraped reviews or testimonials",
      "No vendor graphics without rights",
    ],
  },
  {
    icon: "/images/improve-local-presence/icons/boundary-private.svg",
    title: "In authenticated analysis",
    cardClass: "border-[#00C8B8] bg-[#10535A]",
    items: [
      "Your own owner-confirmed locations",
      "Deny by default, with no cross-tenant examples",
      "Source rights and retention applied",
      "Reviewed and authorized by the owner",
    ],
  },
];

/** Section 11 — PRIVATE BOUNDARY (Public guide, private analysis) */
export default function PrivateBoundary() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[700px] flex-col items-center gap-[14.9px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
              / Evidence rights
            </p>
            <SplitText
              as="h2"
              text="Public guide, private analysis"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
              Reviews, sources and private data each have their own rules, and
              nothing
              <br className="hidden md:inline" /> crosses over by default.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          {PANELS.map((panel, i) => (
            <Reveal key={panel.title} delay={i * 90} className="h-full">
              <div
                className={`flex h-full min-h-[311px] flex-col rounded-[24px] border p-7 sm:p-9 ${panel.cardClass}`}
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[rgba(0,200,184,0.14)]">
                  <Image
                    src={panel.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>
                <h3 className="mt-[18px] text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-white">
                  {panel.title}
                </h3>
                <ul className="mt-[18px] flex flex-col gap-3">
                  {panel.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-[22.5px] text-white/[0.88]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[8px] size-1.5 shrink-0 rounded-full bg-[#00C8B8]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
