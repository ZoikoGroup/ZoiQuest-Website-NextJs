import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/challenge-agencies-consultancies/icons/";

const PACKAGES = [
  {
    icon: `${ICON}commercial-whitelabel.svg`,
    title: "White-label",
    text: "Client-facing branding, subject to an approved SKU.",
  },
  {
    icon: `${ICON}commercial-seats.svg`,
    title: "Seats & client counts",
    text: "Scoped to your signed commercial terms.",
  },
  {
    icon: `${ICON}commercial-quotas.svg`,
    title: "Quotas & access",
    text: "Confirmed in a staffed commercial assessment.",
  },
];

/** Section 10 — Commercial & packaging (White-label, seats and client counts — confirmed, not claimed) */
export default function CommercialPackaging() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Commercial & packaging"
          title="White-label, seats and client counts — confirmed, not claimed"
          intro="These depend on an approved agreement and product release. We'll confirm what's actually available rather than imply an agency tier here."
          titleClassName={H2}
        />

        <div className="mt-9 flex flex-col gap-[22px]">
          <div className="grid grid-cols-1 gap-[22px] md:grid-cols-3">
            {PACKAGES.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="relative flex h-full flex-col gap-[5px] rounded-[18px] border border-[#DCE8E8] bg-white p-[22px] transition-colors hover:border-[#9ED3CF]">
                  <span className="absolute right-4 top-[17px] rounded-full bg-[#FFF5EC] px-2.5 py-[3px] text-[10.5px] font-bold leading-[16.8px] text-[#8A6A30]">
                    Conditional
                  </span>

                  <div className="pb-1 pt-1.5">
                    <Image
                      src={item.icon}
                      alt=""
                      width={17}
                      height={17}
                      unoptimized
                      className="size-[17px]"
                    />
                  </div>

                  <h3 className="pt-1.5 text-[17px] font-bold leading-[18.36px] tracking-[-0.018em] text-[#0C2E30]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[22.4px] text-[#284648]">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={180}>
            <div>
              <Link
                href="/#book-demo"
                className="inline-flex items-center gap-[7px] text-[17px] font-semibold leading-[27.2px] text-[#0A6B66] transition-opacity hover:opacity-80"
              >
                <span>Talk to sales about agency terms</span>
                <Image
                  src={`${ICON}arrow-teal.svg`}
                  alt=""
                  width={17}
                  height={17}
                  unoptimized
                  className="size-[17px] shrink-0"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
