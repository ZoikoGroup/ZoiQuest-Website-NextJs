import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const KEYS = [
  {
    icon: "/images/approve-governed-actions/icons/key-request.svg",
    title: "Request",
    description: "Submit a scoped proposal and watch its state.",
    heldBy: "Held by: Requester",
  },
  {
    icon: "/images/approve-governed-actions/icons/key-policy.svg",
    title: "Policy",
    description: "Approve policy versions and risk tiers.",
    heldBy: "Held by: Policy owner",
  },
  {
    icon: "/images/approve-governed-actions/icons/key-approve.svg",
    title: "Approve",
    description: "Decide within an active delegation.",
    heldBy: "Held by: Reviewer",
  },
  {
    icon: "/images/approve-governed-actions/icons/key-execute.svg",
    title: "Execute",
    description: "Run the exact, unexpired approved intent.",
    heldBy: "Held by: Executor service",
  },
  {
    icon: "/images/approve-governed-actions/icons/key-audit.svg",
    title: "Audit",
    description: "Read the redacted trail. Never edit it.",
    heldBy: "Held by: Auditor",
  },
];

/** Section 05 — KEYS (No one person holds every key) */
export default function PermissionKeys() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[15px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Who may decide
              </p>
              <SplitText
                as="h2"
                lines={["No one person holds", "every key"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Five permissions are kept apart, so asking, approving and
                <br className="hidden min-[1400px]:inline" /> carrying out are
                never the same person or service by default.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="relative mt-12 aspect-[1240/369] w-full overflow-hidden rounded-[28px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] lg:mt-16">
            <Image
              src="/images/approve-governed-actions/keys-collaborating.png"
              alt="Colleagues collaborating at a table"
              fill
              sizes="(min-width: 1440px) 1240px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {KEYS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 65}>
              <article className="flex h-full min-h-[271px] flex-col rounded-[22px] border border-[#DCE8E8] bg-white px-[21px] pb-[21px] pt-6">
                <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[#07282C]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>

                <p className="mt-3 text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.08em] text-[#0A766F]">
                  Permission
                </p>

                <h3 className="mt-3 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-6 text-[#4A5F62]">
                  {item.description}
                </p>

                <div className="mt-auto pt-3">
                  <div className="flex h-[33px] w-full items-center rounded-[8px] bg-[#E0F4F1] px-2.5 text-[13px] font-bold leading-[16.57px] text-[#10535A]">
                    {item.heldBy}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-3 flex items-start gap-4 rounded-[20px] bg-[#10535A] px-7 py-6 sm:items-center sm:px-8">
            <Image
              src="/images/approve-governed-actions/icons/keys-info.svg"
              alt=""
              width={22}
              height={22}
              unoptimized
              className="mt-0.5 size-[22px] shrink-0 sm:mt-0"
            />
            <p className="text-[16px] leading-6 text-white">
              <strong className="font-bold">No implied self-approval.</strong> A
              requester can’t approve their own material action, and a second
              reviewer is added where policy says so.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
