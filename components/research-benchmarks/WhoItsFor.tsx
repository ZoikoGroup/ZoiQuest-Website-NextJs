import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/research-benchmarks/";
const ICON = "/images/research-benchmarks/icons/";

const AUDIENCES = [
  {
    title: "Researchers analysts",
    image: "hero-research.webp",
    icon: "who-researchers.svg",
  },
  {
    title: "SEO & AEO leads",
    image: "who-seo-leads.webp",
    icon: "who-seo-leads.svg",
  },
  {
    title: "Policy reviewers",
    image: "who-policy.webp",
    icon: "who-policy.svg",
  },
  {
    title: "Journalists",
    image: "who-journalists.webp",
    icon: "who-journalists.svg",
  },
  {
    title: "Enterprise evaluators",
    image: "who-enterprise.webp",
    icon: "who-enterprise.svg",
  },
  {
    title: "Accessibility readers",
    image: "who-accessibility.webp",
    icon: "who-accessibility.svg",
  },
] as const;

export default function WhoItsFor() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
              / Who it&apos;s for
            </p>
          </Reveal>
          <h2 className={`${H2} mt-3`}>
            <SplitText text="Research you can check before you quote" />
          </h2>
          <Reveal delay={120}>
            <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
              Written so analysts, journalists and reviewers can see exactly
              what a number means.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {AUDIENCES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 55}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#DCE8E8] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="relative h-[191px] w-full overflow-hidden">
                  <Image
                    src={`${IMG}${item.image}`}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 200px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-start gap-2 p-4">
                  <Image
                    src={`${ICON}${item.icon}`}
                    alt=""
                    width={18}
                    height={18}
                    className="mt-0.5 h-[18px] w-[18px] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-[14px] font-bold leading-[1.35] text-[#0C2E30]">
                    {item.title}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
