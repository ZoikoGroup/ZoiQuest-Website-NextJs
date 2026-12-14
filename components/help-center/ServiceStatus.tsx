import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/help-center/";
const ICON = "/images/help-center/icons/";

export default function ServiceStatus() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[minmax(0,528px)_1fr] xl:gap-16">
          <Reveal>
            <div className="relative h-[320px] w-full overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white sm:h-[422px]">
              <Image
                src={`${IMG}service-status.webp`}
                alt="Signed ZoiQuest service status feed monitoring"
                fill
                sizes="(max-width: 1280px) 100vw, 528px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="space-y-6">
            <div className="space-y-3.5">
              <Reveal>
                <p className="text-[14px] font-bold text-[#0A6B66]">
                  / Service status
                </p>
              </Reveal>
              <SplitText
                as="h2"
                text="We show status only when we can prove it"
                className={H2}
              />
              <Reveal delay={0.1}>
                <p className="text-[17px] leading-[1.65] text-[#51696B]">
                  An outage banner appears here only from an official, signed
                  status source, with the time it was checked. Until then,
                  status is shown as unknown, not as &quot;all good&quot;.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.14}>
              <div className="flex flex-wrap items-center gap-4 rounded-[16px] border border-[#E3ECEC] bg-white px-6 py-[21px]">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 rounded-full bg-[#B7C6C7]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[16px] font-bold text-[#0C2E30]">
                    Status: Unknown
                  </p>
                  <p className="text-[14px] text-[#51696B]">
                    No signed status feed connected.
                  </p>
                </div>
                <Link
                  href="/release-notes"
                  className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[#0A6B66] transition-colors hover:text-[#07353C]"
                >
                  <span>Release notes</span>
                  <Image
                    src={`${ICON}link-arrow-teal.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
