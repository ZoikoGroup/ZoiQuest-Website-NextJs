import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function InfoCircleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 7.25v3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="8" cy="5.25" r="0.75" fill="currentColor" />
    </svg>
  );
}

/** Section 03 — BILLING & CURRENCY (Billing options appear only once they're signed) */
export default function PricingBillingCurrency() {
  return (
    <section
      id="billing-currency"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="rounded-[24px] bg-[#F5F9F9] p-6 text-[#07282C] shadow-[0_8px_28px_rgba(7,40,44,0.04)] sm:p-10 lg:rounded-[32px] lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,540fr)_minmax(0,490fr)] lg:gap-12">
            <div className="flex flex-col items-start">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Billing &amp; currency
              </p>

              <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Billing options appear
                <br />
                only once they&apos;re signed
              </h2>

              <p className="mt-4 max-w-[490px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
                Monthly or annual billing, and the currencies shown, will come
                from the approved price book for each market. Every price will
                show its currency, billing unit and tax basis together.
              </p>

              <div className="mt-6 grid w-full max-w-[490px] grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="billing-cadence-status"
                    className="block text-[12px] font-bold leading-[18px] text-[#07282C]"
                  >
                    Billing cadence
                  </label>
                  <input
                    id="billing-cadence-status"
                    type="text"
                    readOnly
                    disabled
                    value="Not yet offered"
                    aria-label="Billing cadence: Not yet offered"
                    className="mt-1.5 h-11 w-full cursor-not-allowed rounded-[10px] border border-[#E3ECEC] bg-[#EEF3F3] px-3.5 text-[12.5px] font-medium text-[#8FA9AC]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="billing-currency-status"
                    className="block text-[12px] font-bold leading-[18px] text-[#07282C]"
                  >
                    Currency
                  </label>
                  <input
                    id="billing-currency-status"
                    type="text"
                    readOnly
                    disabled
                    value="Not yet confirmed"
                    aria-label="Currency: Not yet confirmed"
                    className="mt-1.5 h-11 w-full cursor-not-allowed rounded-[10px] border border-[#E3ECEC] bg-[#EEF3F3] px-3.5 text-[12.5px] font-medium text-[#8FA9AC]"
                  />
                </div>
              </div>

              <div className="mt-4 flex max-w-[490px] items-start gap-2.5 text-[12px] leading-[18px] text-[#51696B]">
                <InfoCircleIcon />
                <p>
                  We never convert currency from your language or location.
                  Prices will only be shown for markets that are approved.
                </p>
              </div>
            </div>

            <div className="relative aspect-[490/330] w-full overflow-hidden rounded-[20px] bg-[#0A3D44] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/pricing/5.png"
                alt="Two colleagues discussing billing options and commercial plans over coffee and a laptop"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
