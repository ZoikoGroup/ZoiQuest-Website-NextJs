import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const AUTH_POINTS = [
  "The documented method for your version is the only safe one.",
  "Tokens are secrets — never in URLs, logs or screenshots.",
  "Browser and machine clients get different, appropriate grants.",
  "Security follows current IETF guidance where it applies.",
];

/** Section 04 — Authentication (Use only your approved method) */
export default function Authentication() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[22.4px]">
                <span className="text-[#00C8B8]">/ </span>
                <span className="text-[#0A6B66]">Authentication</span>
              </p>

              <SplitText
                as="h2"
                lines={["Use only your approved", "method"]}
                className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
              />

              <p className="mt-[15px] max-w-[592px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                There is no single universal way in. The credential type, issuer
                and token handling are defined by the API version you’re
                approved for — so this page documents the principle, not a
                specific grant. If bearer tokens apply, they travel only over
                TLS and never appear in logs or URLs.
              </p>

              <ul className="mt-9 flex flex-col gap-[14px]">
                {AUTH_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Image
                      src="/images/api-overview/icons/check-teal.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-[2px] size-5 shrink-0"
                    />
                    <span className="text-[15.5px] leading-[24.8px] text-[#284648]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative aspect-[592/444] w-full overflow-hidden rounded-[18px]">
              <Image
                src="/images/api-overview/auth-safely.png"
                alt="Authenticating safely"
                fill
                sizes="(min-width: 1280px) 592px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
