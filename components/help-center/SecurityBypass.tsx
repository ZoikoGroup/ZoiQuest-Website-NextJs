import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/help-center/icons/";

export default function SecurityBypass() {
  return (
    <section className="w-full bg-white py-12">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[22px] border border-[#F2C9B5] bg-[#FCEDE4] px-7 py-7 sm:px-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5 sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-white">
                <Image
                  src={`${ICON}security-alert.svg`}
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7"
                  aria-hidden="true"
                />
              </div>
              <div className="max-w-[780px]">
                <h2 className="text-[20px] font-extrabold leading-[1.25] text-[#5C2408] sm:text-[22px]">
                  Think your account is compromised? Skip the articles.
                </h2>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-[#7A3A1A]">
                  Unexpected sign-ins, suspicious links or exposed credentials
                  go straight to the security team. Don&apos;t keep
                  troubleshooting, and don&apos;t paste anything secret here.
                </p>
              </div>
            </div>

            <Link
              href="/contact-support#channels"
              className="inline-flex h-[52px] shrink-0 items-center gap-2.5 rounded-full bg-[#8A3A12] px-6 text-[16px] font-bold text-white transition-colors hover:bg-[#702E0D]"
            >
              <span>Report a security issue</span>
              <Image
                src={`${ICON}arrow-white.svg`}
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
