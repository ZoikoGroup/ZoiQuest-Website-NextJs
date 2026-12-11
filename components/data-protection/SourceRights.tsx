import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/data-protection/";
const ICON = "/images/data-protection/icons/";

const POINTS = [
  {
    icon: `${ICON}rights-access.svg`,
    title: "Access rights",
    text: "Whether a source may be observed at all, and under what terms.",
  },
  {
    icon: `${ICON}rights-reuse.svg`,
    title: "Reuse & display rights",
    text: "Whether it may be stored, shown to you or redistributed. Often these are narrower than access.",
  },
  {
    icon: `${ICON}rights-provenance.svg`,
    title: "Provenance by scope",
    text: "Each observation keeps its source, period and market. See Source provenance.",
  },
] as const;

export default function SourceRights() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="min-w-0 lg:col-span-6">
            <div className="relative h-[320px] overflow-hidden rounded-[20px] sm:h-[420px] lg:h-[470px]">
              <Image
                src={`${IMG}source-rights.webp`}
                alt="Reviewing source access and reuse permissions"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 flex max-w-[360px] items-center gap-3 rounded-[14px] bg-white px-[18px] py-4 shadow-[0_16px_40px_0_rgba(7,40,44,0.16)]">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E2F7F4]">
                  <Image
                    src={`${ICON}rights-callout.svg`}
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[15px] font-bold text-[#0C2E30]">
                    Available ≠ authorized
                  </div>
                  <div className="text-[13px] text-[#51696B]">
                    The owner reviews rights before any release
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Source rights
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Public doesn't mean free to reuse"
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.08}>
              <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
                Being able to see information doesn&apos;t give the right to
                ingest, reproduce or republish it. Each source carries its own
                access and reuse terms, and its provenance is tracked.
              </p>
            </Reveal>

            <div className="mt-8 flex flex-col gap-5">
              {POINTS.map((item, i) => (
                <Reveal key={item.title} delay={0.06 * i}>
                  <div className="flex items-start gap-4">
                    <div className="flex size-[46px] shrink-0 items-center justify-center rounded-[12px] border border-[#E3ECEC] bg-white">
                      <Image
                        src={item.icon}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[19px] font-bold text-[#0C2E30]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-[1.6] text-[#51696B]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
