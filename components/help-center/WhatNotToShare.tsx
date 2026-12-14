import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/help-center/";
const ICON = "/images/help-center/icons/";

const CARDS = [
  {
    title: "Passwords & codes",
    description:
      "Including one-time codes. Support will never ask for them.",
    image: "dont-share-passwords.webp",
    icon: "warn-passwords.svg",
  },
  {
    title: "API keys & tokens",
    description: "Or cookies, or anything that grants access.",
    image: "dont-share-keys.webp",
    icon: "warn-keys.svg",
  },
  {
    title: "Customer data",
    description: "Names, emails or records belonging to anyone.",
    image: "dont-share-customer.webp",
    icon: "warn-customer.svg",
  },
  {
    title: "Raw logs & screenshots",
    description: "Unless support asks through a secure channel, redacted.",
    image: "dont-share-logs.webp",
    icon: "warn-logs.svg",
  },
] as const;

export default function WhatNotToShare() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Keep it safe
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Four things never to share when asking for help"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#51696B]">
              Not in search, not in feedback and not with anyone claiming to be
              support. Describe the symptom instead.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.05 * i}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative h-[220px] w-full overflow-hidden bg-[#E9F1F1]">
                  <Image
                    src={`${IMG}${card.image}`}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={`${ICON}${card.icon}`}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.55] text-[#51696B]">
                    {card.description}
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
