import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/product-walkthroughs/icons/";

const CARDS = [
  {
    title: "Caller",
    description: "Which app is asking?",
    icon: "scope-caller.svg",
  },
  {
    title: "Resource",
    description: "What does it want to reach?",
    icon: "scope-resource.svg",
  },
  {
    title: "Scope",
    description: "What is the token allowed to do?",
    icon: "scope-scope.svg",
  },
  {
    title: "Denied path",
    description: "What happens when it asks for more?",
    icon: "scope-denied.svg",
  },
] as const;

export default function DeveloperScope() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-16">
          <div className="max-w-[638px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / For developers
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Understand API scope without a real key"
              className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[528px] text-[17px] leading-[1.65] text-[#B7CCCD]">
              W11 explains who can access what, and why a request gets refused.
              The token in the example is deliberately fake.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.05 * i}>
              <div className="flex h-full flex-col gap-2.5 rounded-[16px] border border-[#1E4448] bg-[#133236] p-[21px]">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={`${ICON}${card.icon}`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-[17px] font-bold text-white">
                    {card.title}
                  </h3>
                </div>
                <p className="text-[14px] leading-[1.5] text-[#B7CCCD]">
                  {card.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
