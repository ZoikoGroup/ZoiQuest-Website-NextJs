import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/security-overview/";
const ICON = "/images/security-overview/icons/";

const CARDS = [
  {
    image: `${IMG}engineering-secure-dev.webp`,
    icon: `${ICON}eng-secure-dev.svg`,
    title: "Secure development",
    text: "Change review, testing, patching and report intake. We publish no penetration-test dates or bug bounty without proof.",
  },
  {
    image: `${IMG}engineering-supply-chain.webp`,
    icon: `${ICON}eng-supply-chain.svg`,
    title: "Supply chain",
    text: "Dependency and supplier governance, described as concepts. Supplier scope is verified on a dedicated subprocessor page, and we make no blanket supplier certification claims.",
  },
  {
    image: `${IMG}engineering-resilience.webp`,
    icon: `${ICON}eng-resilience.svg`,
    title: "Resilience & recovery",
    text: "Backup and restoration objectives, with no invented uptime, RTO or RPO figures. We claim tested recovery only once signed exercise evidence exists.",
  },
] as const;

export default function BuildSupplyRecover() {
  return (
    <section
      id="build-supply-recover"
      className="w-full bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Build, supply &amp; recover
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Security starts before runtime"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[17px] leading-[28px] text-[#51696B]">
              Each of these is a proposed control family with its own validation
              gate. Availability is a separate goal from security, so it&apos;s
              covered in its own card.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.06 * i}>
              <article className="relative flex h-[440px] flex-col justify-end overflow-hidden rounded-[20px]">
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
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 30%, rgba(7, 40, 44, 0.94) 72%)",
                  }}
                />
                <div className="relative z-10 flex flex-col gap-4 p-7">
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
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
