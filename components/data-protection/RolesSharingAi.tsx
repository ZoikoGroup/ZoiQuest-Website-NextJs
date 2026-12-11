import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/data-protection/";
const ICON = "/images/data-protection/icons/";

const CARDS = [
  {
    image: `${IMG}roles-responsibilities.webp`,
    icon: `${ICON}roles-controller.svg`,
    title: "Roles & responsibilities",
    text: "Controller or processor roles are stated only once the exact purpose and contract have been validated by counsel.",
    status: "Status: Pending legal review",
  },
  {
    image: `${IMG}suppliers-transfers.webp`,
    icon: `${ICON}roles-suppliers.svg`,
    title: "Suppliers & transfers",
    text: "Recipient categories, countries and transfer mechanisms appear only when documented. We don't name vendors or locations until they're approved.",
    status: "Status: Not yet published",
  },
  {
    image: `${IMG}ai-training.webp`,
    icon: `${ICON}roles-ai.svg`,
    title: "AI training & model improvement",
    text: "Any use of data to train or improve models needs its own exact scope and an owner-approved policy. We make no blanket promise until that exists.",
    status: "Status: Policy not established",
  },
] as const;

export default function RolesSharingAi() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="max-w-[820px]">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Roles, sharing &amp; model use
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Who decides, who receives, and what about AI"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.08}>
            <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
              We describe these only from documented facts. Until they&apos;re
              verified, we say so here instead of guessing.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.06 * i}>
              <article className="relative flex h-[460px] flex-col justify-end overflow-hidden rounded-[20px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 25%, rgba(7, 40, 44, 0.95) 70%)",
                  }}
                />
                <div className="relative z-10 flex flex-col gap-3.5 p-7">
                  <div className="flex size-11 items-center justify-center rounded-[12px] bg-white/14">
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                    />
                  </div>
                  <h3 className="text-[19px] font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[#D2E6E6]">
                    {card.text}
                  </p>
                  <p className="text-[13px] font-bold text-[#00C8B8]">
                    {card.status}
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
