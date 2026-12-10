import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/security-overview/icons/";

const FRAMEWORKS = [
  {
    icon: `${ICON}framework-nist-csf.svg`,
    title: "NIST CSF 2.0",
    subtitle: "Governance taxonomy",
  },
  {
    icon: `${ICON}framework-owasp.svg`,
    title: "OWASP ASVS 5.0",
    subtitle: "App verification planning",
  },
  {
    icon: `${ICON}framework-nist-800.svg`,
    title: "NIST SP 800-207",
    subtitle: "Zero-trust design reference",
  },
  {
    icon: `${ICON}framework-wcag.svg`,
    title: "W3C WCAG 2.2",
    subtitle: "Accessibility design target",
  },
] as const;

export default function FrameworksCertifications() {
  return (
    <section
      id="frameworks"
      className="w-full bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Frameworks &amp; certifications
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="References we design against, not badges we claim"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[17px] leading-[28px] text-[#51696B]">
              Public frameworks guide our design and testing. Using a framework
              as a reference isn&apos;t an audit, and it doesn&apos;t mean
              we&apos;ve passed one.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
          {FRAMEWORKS.map((fw, i) => (
            <Reveal key={fw.title} delay={0.05 * i}>
              <div className="flex flex-wrap items-center justify-between gap-3.5 rounded-[14px] border border-[#E3ECEC] bg-white px-[21px] py-[19px]">
                <div className="flex items-center gap-3.5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E2F7F4]">
                    <Image
                      src={fw.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-bold text-[#0C2E30]">
                      {fw.title}
                    </h3>
                    <p className="text-[13px] text-[#51696B]">{fw.subtitle}</p>
                  </div>
                </div>

                <span className="rounded-full border border-[#BFDCD9] px-3 py-1 text-[12px] font-bold text-[#0A6B66]">
                  Reference only
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <div className="mt-6 flex flex-wrap items-center gap-6 rounded-[20px] border border-dashed border-[#BFD3D3] bg-[#FBFDFD] p-7 sm:p-8">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-[16px] bg-[#F4F8F8]">
              <Image
                src={`${ICON}cert-none.svg`}
                alt=""
                width={30}
                height={30}
                unoptimized
              />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-[19px] font-bold text-[#0C2E30]">
                Independent certifications: none displayed
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#51696B]">
                We show a certification only with independent, current and
                correctly scoped evidence, plus permission to use its mark.
                Until then, no logo appears here.
              </p>
            </div>

            <span className="rounded-full bg-[#F4F8F8] px-3.5 py-2 text-[13px] font-bold text-[#51696B]">
              Status: Not assessed
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
