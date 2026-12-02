import Image from "next/image";
import Link from "next/link";
import { SplitText } from "@/components/home";

const HERO_FEATURES = [
  {
    icon: "/images/challenge-agencies-consultancies/icons/hero-client-boundaries.svg",
    title: "Client boundaries",
    text: "Separation as a design objective.",
  },
  {
    icon: "/images/challenge-agencies-consultancies/icons/hero-consistent-framing.svg",
    title: "Consistent framing",
    text: "Same method, per client context.",
  },
  {
    icon: "/images/challenge-agencies-consultancies/icons/hero-client-ready.svg",
    title: "Client-ready evidence",
    text: "Defensible, with source and limits.",
  },
  {
    icon: "/images/challenge-agencies-consultancies/icons/hero-accountable-handoff.svg",
    title: "Accountable handoff",
    text: "Roles and consent, not auto-action.",
  },
];

/** Section 1 — Hero (Agencies & consultancies · Search & AI discovery intelligence) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#07282C] lg:rounded-b-[80px]">
      <div aria-hidden="true" className="absolute inset-0 bg-[#0A3A40]" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(134deg, rgba(7, 40, 44, 0.94) 0%, rgba(10, 58, 64, 0.82) 45%, rgba(10, 58, 64, 0.42) 100%)",
        }}
      />

      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center px-5 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pt-[100px]">
        <div className="flex max-w-[1003px] flex-col items-center gap-[19px] text-center">
          <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[0.12em] text-[#8FE0D6]">
            Agencies &amp; consultancies · Search &amp; AI discovery intelligence
          </p>

          <SplitText
            as="h1"
            immediate
            lines={[
              "Understand discovery across",
              "independent client engagements.",
            ]}
            className="text-[34px] font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px] lg:leading-[73.44px]"
          />

          <p
            className="animate-zq-fade-up max-w-[1001px] text-lg leading-7 text-[#CFE7E4] sm:text-[20px] sm:leading-[32px]"
            style={{ animationDelay: "260ms" }}
          >
            Frame search, AI-answer and market observations consistently — with
            source context, clear client boundaries and accountable next steps.
          </p>

          <div
            className="animate-zq-fade-up flex flex-wrap items-center justify-center gap-3.5 pt-3"
            style={{ animationDelay: "380ms" }}
          >
            <Link
              href="/#book-demo"
              className="inline-flex items-center gap-[9px] rounded-full border border-transparent bg-[#00C8B8] px-6 py-3.5 text-base font-semibold leading-[25.6px] text-[#07332F] transition-colors hover:bg-[#19DAC9]"
            >
              <span>Book a demo</span>
              <Image
                src="/images/challenge-agencies-consultancies/icons/arrow-dark.svg"
                alt=""
                width={18}
                height={18}
                unoptimized
                className="size-[18px] shrink-0"
              />
            </Link>

            <Link
              href="/#data-trust"
              className="inline-flex items-center rounded-full border border-white/35 bg-white/12 px-6 py-3.5 text-base font-semibold leading-[25.6px] text-white backdrop-blur-[4px] transition-colors hover:bg-white/20"
            >
              <span>Review Data &amp; Trust</span>
            </Link>
          </div>
        </div>

        <ul className="mt-14 grid w-full grid-cols-1 gap-6 border-t border-white/12 py-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5 lg:py-[44px]">
          {HERO_FEATURES.map(({ icon, title, text }) => (
            <li key={title} className="flex items-start gap-3">
              <span className="mt-[1px] flex size-[22px] shrink-0 items-center justify-center">
                <Image
                  src={icon}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="size-[22px]"
                />
              </span>
              <div className="flex flex-col gap-0.5 text-left">
                <p className="text-[15px] font-bold leading-[16.2px] tracking-[-0.018em] text-white">
                  {title}
                </p>
                <p className="text-[13px] leading-[20.8px] text-[#9FC9C5]">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div
          className="animate-zq-fade-up w-full rounded-t-[18px] border border-b-0 border-white/14 bg-white/5 p-4 pb-0"
          style={{ animationDelay: "240ms" }}
        >
          <div className="relative h-[220px] w-full overflow-hidden rounded-t-[14px] sm:h-[340px] lg:h-[420px]">
            <Image
              src="/images/challenge-agencies-consultancies/hero-agency-collaboration.webp"
              alt="Agency and consultancy team collaborating on client research"
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1209px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
