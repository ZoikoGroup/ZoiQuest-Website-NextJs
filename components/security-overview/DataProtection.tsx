import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/security-overview/";
const ICON = "/images/security-overview/icons/";

const ITEMS = [
  {
    icon: `${ICON}protection-transit.svg`,
    title: "In transit",
    text: "We name protocol versions only once engineering evidence exists.",
  },
  {
    icon: `${ICON}protection-rest.svg`,
    title: "At rest",
    text: "Stated by environment and data class, backed by a confirmed data inventory.",
  },
  {
    icon: `${ICON}protection-keys.svg`,
    title: "Keys & secrets",
    text: "Custody, rotation and access are governed, and we never publish the topology.",
  },
] as const;

export default function DataProtection() {
  return (
    <section id="data-protection" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Data protection
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text='Protection scoped by data class, never "all data"'
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.08}>
              <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
                Encryption in transit and at rest are control families we verify
                for each product component and data class, including backups and
                logs. Where exceptions exist, we name them.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ITEMS.map((item, i) => (
                <Reveal key={item.title} delay={0.06 * i}>
                  <div className="flex h-full flex-col gap-3 rounded-[16px] border border-[#E3ECEC] bg-white p-[21px]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                    />
                    <h3 className="text-[19px] font-bold text-[#0C2E30]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[1.55] text-[#51696B]">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-6">
            <div className="relative h-[320px] overflow-hidden rounded-[20px] sm:h-[420px] lg:h-[470px]">
              <Image
                src={`${IMG}data-protection.webp`}
                alt="Data protection verified by environment and data class"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
