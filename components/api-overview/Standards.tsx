import type { ReactNode } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STANDARDS: {
  rfc: string;
  title: string;
  description: ReactNode;
  note: string;
}[] = [
  {
    rfc: "RFC 9700",
    title: "OAuth 2.0 Security",
    description: (
      <>
        Current best practice for securing authorization
        <br className="hidden xl:inline" /> flows, including client binding and
        PKCE.
      </>
    ),
    note: "Baseline only if OAuth is confirmed for this product.",
  },
  {
    rfc: "RFC 6750",
    title: "Bearer Token Usage",
    description: (
      <>
        Safe transport and handling of bearer tokens over
        <br className="hidden xl:inline" /> TLS.
      </>
    ),
    note: "Applies only where bearer tokens are used.",
  },
  {
    rfc: "RFC 9457",
    title: "Problem Details",
    description: "A normalized JSON shape for HTTP error responses.",
    note: "Candidate error format, subject to the API contract.",
  },
];

/** Section 11 — Built on standards (The references this design leans on) */
export default function Standards() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Built on standards</span>
            </p>

            <SplitText
              as="h2"
              text="The references this design leans on"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Where a mechanism applies, it follows established IETF guidance
              rather than a
              <br className="hidden md:inline" /> bespoke scheme — each one
              conditional on the approved contract.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-[18px] lg:mt-[64px] lg:grid-cols-3">
          {STANDARDS.map((item, index) => (
            <Reveal key={item.rfc} delay={index * 60}>
              <div className="flex h-full flex-col justify-between rounded-[16px] border border-[#DCE8E8] bg-white px-[25px] pb-[26px] pt-[33px]">
                <div>
                  <p className="font-mono text-[12px] font-bold leading-[19.2px] text-[#0A6B66]">
                    {item.rfc}
                  </p>
                  <h3 className="mt-[6px] text-[17px] font-bold leading-[18.36px] tracking-[-0.018em] text-[#0C2E30]">
                    {item.title}
                  </h3>
                  <p className="mt-[11px] text-[14px] leading-[21.7px] text-[#284648]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-[#DCE8E8] pt-[11px] text-[12px] leading-[19.2px] text-[#51696B]">
                  {item.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
