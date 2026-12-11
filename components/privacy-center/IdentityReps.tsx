import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const REPS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "Your own request",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          A risk-based check, usually through the account
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          or email you already use with us. No file uploads
        </span>
        <br className="hidden lg:inline" /> by default.
      </>
    ),
    image: "/images/privacy-center/identity-1.png",
    icon: "/images/privacy-center/icons/identity-1.svg",
  },
  {
    title: "Authorized representative",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          An agent shows written authority. We may
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          confirm directly with the person they represent.
        </span>
      </>
    ),
    image: "/images/privacy-center/identity-2.png",
    icon: "/images/privacy-center/icons/identity-2.svg",
  },
  {
    title: "Guardian or legal proxy",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Proof of legal authority, requested securely, with
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          extra care for the person the request is about.
        </span>
      </>
    ),
    image: "/images/privacy-center/identity-3.png",
    icon: "/images/privacy-center/icons/identity-3.svg",
  },
];

/** Section 07 — Identity & representatives (Proof that's proportionate, for you or on someone's behalf) */
export default function IdentityReps() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="max-w-[940px]">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Identity &amp; representatives
            </p>

            <SplitText
              as="h2"
              lines={[
                "Proof that's proportionate, for you or",
                "on someone's behalf",
              ]}
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 text-[14.5px] leading-[24px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[17px] min-[1400px]:leading-[28px] min-[1400px]:tracking-[-0.005em]">
              <span className="lg:whitespace-nowrap">
                We match the identity check to the risk of the request. People
                acting for someone else show their
              </span>
              <br className="hidden lg:inline" /> authority, and the person they
              represent gets extra protection.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-3 min-[1400px]:gap-6">
          {REPS.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <article className="relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[20px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1400px) 397px, (min-width: 1024px) 31vw, 100vw"
                  className="pointer-events-none object-cover"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 25%, rgba(7, 40, 44, 0.95) 68%)",
                  }}
                />

                <div className="relative z-10 p-5 min-[1400px]:p-7">
                  <span className="flex size-11 items-center justify-center rounded-[12px] bg-white/[0.14]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <h3 className="mt-4 text-[18px] font-bold leading-[24px] text-white min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[11px] leading-[18.5px] tracking-[-0.015em] text-[#D2E6E6] min-[1400px]:text-[13px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.01em]">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
