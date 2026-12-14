import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/release-notes/";
const ICON = "/images/release-notes/icons/";

const READERS = [
  {
    image: `${IMG}reader-curious-visitors.webp`,
    icon: `${ICON}reader-curious.svg`,
    title: "Curious visitors",
    text: "What's changed recently, in plain words.",
  },
  {
    image: `${IMG}reader-customers.webp`,
    icon: `${ICON}reader-customers.svg`,
    title: "Customers",
    text: "Does this affect my plan, region or workflow?",
  },
  {
    image: `${IMG}reader-developers.webp`,
    icon: `${ICON}reader-developers.svg`,
    title: "Developers",
    text: "Do I need to migrate, and by when?",
  },
  {
    image: `${IMG}reader-security-reviewers.webp`,
    icon: `${ICON}reader-security.svg`,
    title: "Security reviewers",
    text: "Is my version affected, and what's the fix?",
  },
] as const;

export default function WhoItsFor() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Who it&apos;s for
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="One record, four kinds of reader"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[17px] leading-[1.65] text-[#51696B]">
              Each note is written so every reader can quickly answer their own
              question.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {READERS.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative h-[220px] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                    />
                    <h3 className="text-[19px] font-bold text-[#0C2E30]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.55] text-[#51696B]">
                    {item.text}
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
