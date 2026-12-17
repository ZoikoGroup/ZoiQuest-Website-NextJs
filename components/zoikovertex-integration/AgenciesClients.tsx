import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/zoikovertex-integration/";
const ICON = "/images/zoikovertex-integration/icons/";

export default function AgenciesClients() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[569px_1fr] lg:gap-16">
          <Reveal delay={100}>
            <div className="relative h-[360px] w-full overflow-hidden rounded-[20px] sm:h-[508px]">
              <Image
                src={`${IMG}agencies-clients-visual.webp`}
                alt="Multi-client agency isolation ensuring boundaries between client grants"
                fill
                sizes="(max-width: 1024px) 100vw, 569px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="max-w-[593px]">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Agencies &amp; clients
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Access to Client A never means access to Client B" />
            </h2>
            <Reveal delay={120}>
              <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
                Agencies get permission client by client, brand by brand and
                market by market. Nothing carries over between clients or
                between products.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Reveal delay={160}>
                <article className="flex h-full flex-col rounded-[16px] border border-[#BFDCD9] bg-white p-[19px]">
                  <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E2F7F4] px-3 py-1 text-xs font-bold text-[#0A6B66]">
                    <Image
                      src={`${ICON}badge-allowed.svg`}
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span>Allowed</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#0C2E30]">
                    Agency → Client A · Brand 1
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.55] text-[#4C6669]">
                    Granted by Client A&apos;s owner, expires 31 Jan 2027
                  </p>
                </article>
              </Reveal>

              <Reveal delay={220}>
                <article className="flex h-full flex-col rounded-[16px] border border-[#F2C9B5] bg-white p-[19px]">
                  <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FCEDE4] px-3 py-1 text-xs font-bold text-[#8A3A12]">
                    <Image
                      src={`${ICON}badge-denied.svg`}
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span>Denied</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#0C2E30]">
                    Agency → Client B
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.55] text-[#4C6669]">
                    No grant from Client B&apos;s owner
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
