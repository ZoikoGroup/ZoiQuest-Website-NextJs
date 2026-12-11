import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/data-protection/";
const ICON = "/images/data-protection/icons/";

const CARDS = [
  {
    icon: `${ICON}retention-trigger.svg`,
    title: "Retention trigger",
    text: "The event that starts each schedule, set by data class.",
    status: "Schedule: not established",
  },
  {
    icon: `${ICON}retention-deletion.svg`,
    title: "Deletion or return",
    text: "How data is deleted or handed back at contract end.",
    status: "Process: pending verification",
  },
  {
    icon: `${ICON}retention-backups.svg`,
    title: "Backups & copies",
    text: "Backups, logs and caches have their own lifecycle and exceptions.",
    status: "Exceptions: to be documented",
  },
  {
    icon: `${ICON}retention-holds.svg`,
    title: "Legal holds",
    text: "A legal or contractual duty can pause deletion. When it does, we'll say so.",
    status: "Policy: pending legal review",
  },
] as const;

export default function RetentionDisposal() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="min-w-0 lg:col-span-5">
            <div className="relative h-[360px] overflow-hidden rounded-[20px] sm:h-[500px] lg:h-[660px]">
              <Image
                src={`${IMG}retention-disposal.webp`}
                alt="Data retention schedule and controlled disposal review"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Retention &amp; disposal
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="No made-up day counts"
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.08}>
              <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
                Retention and deletion depend on the data class, legal
                obligations, how systems are built and the approved policy.
                Until a signed inventory and deletion checks exist, each item
                shows its true status.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CARDS.map((card, i) => (
                <Reveal key={card.title} delay={0.05 * i}>
                  <div className="flex h-full flex-col justify-between gap-2.5 rounded-[16px] border border-[#E3ECEC] bg-white p-[21px]">
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center gap-2.5">
                        <Image
                          src={card.icon}
                          alt=""
                          width={20}
                          height={20}
                          unoptimized
                        />
                        <h3 className="text-[19px] font-bold text-[#0C2E30]">
                          {card.title}
                        </h3>
                      </div>
                      <p className="text-[15px] leading-[1.55] text-[#51696B]">
                        {card.text}
                      </p>
                    </div>
                    <p className="pt-1 text-[13px] font-bold text-[#7A5A00]">
                      {card.status}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
