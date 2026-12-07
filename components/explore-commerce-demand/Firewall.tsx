import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PUBLIC_ITEMS = [
  "Definitions",
  "Method",
  "Labelled specimens",
  "Source register",
];

const PRIVATE_ITEMS = [
  "Merchant feeds",
  "Private pricing",
  "Orders & returns",
  "Account status",
];

/** Section 13 — FIREWALL (A firewall between this page and your data) */
export default function Firewall() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
              / Rights &amp; privacy
            </p>
            <SplitText
              as="h2"
              text="A firewall between this page and your data"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="mt-[15px] text-lg leading-[32px] text-white/80 sm:text-[20px]">
              No private pricing, customer events or business secrets reach
              public pages. No
              <br className="hidden lg:inline" /> unlicensed seller or
              marketplace excerpts appear.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 lg:mt-[64px]">
            {/* Public Zone */}
            <div className="rounded-[24px] border border-white/[0.12] bg-[#133236] px-6 py-7 sm:px-[33px] sm:py-[29px]">
              <p className="text-[13px] font-bold uppercase leading-[16.57px] tracking-[0.08em] text-[#7FF0E4]">
                Public page
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {PUBLIC_ITEMS.map((item) => (
                  <div
                    key={item}
                    className="flex h-[49px] items-center rounded-[12px] border border-white/[0.14] bg-white/[0.07] px-4 text-[15px] font-semibold leading-[19.12px] text-white"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Dashed Firewall Divider */}
            <div className="my-6 flex items-center gap-4">
              <div
                aria-hidden="true"
                className="h-[2px] flex-1"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, rgba(246,210,138,0.7) 0 6px, transparent 6px 10px)",
                }}
              />
              <div className="flex shrink-0 items-center gap-2">
                <Image
                  src="/images/explore-commerce-demand/icons/firewall-lock.svg"
                  alt=""
                  width={22}
                  height={22}
                />
                <span className="text-[14px] font-bold uppercase leading-[17.85px] tracking-[0.08em] text-[#F6D28A]">
                  Firewall
                </span>
              </div>
              <div
                aria-hidden="true"
                className="h-[2px] flex-1"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, rgba(246,210,138,0.7) 0 6px, transparent 6px 10px)",
                }}
              />
            </div>

            {/* Private Zone */}
            <div className="rounded-[24px] border border-[#00C8B8] bg-[#10535A] px-6 py-7 sm:px-[33px] sm:py-[29px]">
              <p className="text-[13px] font-bold uppercase leading-[16.57px] tracking-[0.08em] text-[#7FF0E4]">
                Private &amp; authorized
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {PRIVATE_ITEMS.map((item) => (
                  <div
                    key={item}
                    className="flex h-[49px] items-center rounded-[12px] border border-white/[0.14] bg-white/[0.07] px-4 text-[15px] font-semibold leading-[19.12px] text-white"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className="mt-12 flex items-start gap-4 rounded-[20px] bg-[#10535A] px-7 py-6 sm:items-center sm:px-8 lg:mt-[64px]">
            <Image
              src="/images/explore-commerce-demand/icons/firewall-info.svg"
              alt=""
              width={22}
              height={22}
              className="mt-0.5 h-[22px] w-[22px] shrink-0 sm:mt-0"
            />
            <p className="text-[16px] leading-[24px] text-white">
              <strong className="font-bold">ZoikoVertex is separate.</strong>{" "}
              Any action needs its own permission and a human gate. Nothing runs
              silently, and nothing is published, bid or uploaded from
              <br className="hidden min-[1400px]:inline" /> this page.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
