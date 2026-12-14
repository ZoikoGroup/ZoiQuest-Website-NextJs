import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 08 — The honest default (Every endpoint and token here is a specimen.) */
export default function HonestDefaultBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0A3A40] py-20 lg:min-h-[485px] lg:py-[114px]">
      <Image
        src="/images/api-overview/honest-default-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(7, 40, 44, 0.90) 0%, rgba(7, 40, 44, 0.50) 100%)",
        }}
      />

      <div className={`${CONTAINER} relative`}>
        <Reveal>
          <div className="max-w-[697px]">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#8FE0D6]">The honest default</span>
            </p>
            <SplitText
              as="h2"
              lines={["Every endpoint and token here is", "a specimen."]}
              className="mt-3.5 text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-white sm:text-[44px] sm:leading-[47.52px]"
            />
            <p className="mt-4 max-w-[633px] text-[17px] leading-[27.2px] text-[#CFE7E4]">
              Nothing on this page confirms that an API is live, names a real
              host, or defines a
              <br className="hidden md:inline" /> real credential. ZoiQuest is
              being built so the contract-backed reference — not
              <br className="hidden md:inline" /> a marketing page — is the
              single source of truth you integrate against.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
