import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

const VERIFICATION_STEPS = [
  {
    step: "1",
    title: "Read the raw request body",
    description: "Before any parsing or reformatting.",
    highlighted: false,
  },
  {
    step: "2",
    title: "Check the timestamp",
    description: "Reject anything outside your allowed window.",
    highlighted: false,
  },
  {
    step: "3",
    title: "Recompute and compare the signature",
    description:
      "Use a constant-time comparison, never a simple equality check.",
    highlighted: false,
  },
  {
    step: "4",
    title: "Check for a duplicate event ID",
    description: "If you've already processed it, acknowledge it and skip it.",
    highlighted: false,
  },
  {
    step: "5",
    title: "Then process the event",
    description: "Respond quickly and do heavy work asynchronously.",
    highlighted: true,
  },
] as const;

/** Section 05 — VERIFY EVERY DELIVERY (Check before you trust a delivery) */
export default function WebhooksVerifyDelivery() {
  return (
    <section
      id="delivery-verification"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,455fr)_minmax(0,675fr)] lg:gap-12">
          <div className="relative aspect-[455/530] w-full overflow-hidden rounded-[22px] bg-[#0A3D44] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
            <Image
              src="/images/webhooks/6.png"
              alt="Operator holding a package and checking a delivery verification clipboard"
              fill
              sizes="(min-width: 1024px) 39vw, 100vw"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Verify every delivery
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Check before you trust a
              <br />
              delivery
            </h2>

            <p className="mt-3.5 max-w-[560px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              Whatever signing scheme is published for your version, a safe
              receiver runs these checks in order and rejects a delivery the
              moment one fails.
            </p>

            <ol className="mt-7 w-full space-y-4">
              {VERIFICATION_STEPS.map(
                ({ step, title, description, highlighted }) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold leading-none ${
                        highlighted
                          ? "bg-[#00C8B8] text-[#07282C]"
                          : "bg-[#094A50] text-white"
                      }`}
                    >
                      {step}
                    </span>

                    <div>
                      <h3 className="text-[13.5px] font-bold leading-[18px] text-[#07282C]">
                        {title}
                      </h3>
                      <p className="mt-0.5 text-[12px] leading-[18px] text-[#51696B]">
                        {description}
                      </p>
                    </div>
                  </li>
                ),
              )}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
