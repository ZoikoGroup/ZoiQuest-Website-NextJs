import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAMILIES = [
  {
    image: "/images/source-provenance/family-search.png",
    icon: "/images/source-provenance/icons/family-search.svg",
    alt: "Search surfaces",
    title: "Search",
    description: "Observations of public search result surfaces.",
  },
  {
    image: "/images/source-provenance/family-ai.png",
    icon: "/images/source-provenance/icons/family-ai.svg",
    alt: "AI answers",
    title: "AI answers",
    description: "Themes and references seen in sampled AI responses.",
  },
  {
    image: "/images/source-provenance/family-web.png",
    icon: "/images/source-provenance/icons/family-web.svg",
    alt: "Public web",
    title: "Public web",
    description: "Publicly reachable pages reachable is not reusable.",
  },
  {
    image: "/images/source-provenance/family-feed.png",
    icon: "/images/source-provenance/icons/family-feed.svg",
    alt: "Licensed feed",
    title: "Licensed feed",
    description: "Data obtained under a specific provider license.",
  },
  {
    image: "/images/source-provenance/family-customer.png",
    icon: "/images/source-provenance/icons/family-customer.svg",
    alt: "Customer-provided",
    title: "Customer-provided",
    description: "First-party inputs used only under consent and purpose.",
  },
];

/** Section 04 — The source families */
export default function SourceFamilies() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">The source families</span>
            </p>
            <SplitText
              as="h2"
              text="Five kinds of source, five sets of rules"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[770px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              A generic “search data” label hides what really matters. Each
              source family has its own permissions, methods and limitations —
              so each is named.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {FAMILIES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 65}>
              <article className="flex h-full min-h-[334px] flex-col overflow-hidden rounded-[18px] border border-[#DCE8E8] bg-white">
                <div className="relative aspect-[228/157] w-full overflow-hidden bg-[#F4F8F8]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 230px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3.5 left-3.5 flex size-11 items-center justify-center rounded-[12px] bg-white shadow-[0_6px_16px_0_rgba(7,40,44,0.12)]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={21}
                      height={21}
                      unoptimized
                      className="size-[21px]"
                    />
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-[22px] pb-7 pt-7">
                  <h3 className="text-[19px] font-bold leading-[20.52px] tracking-[-0.018em] text-[#0C2E30]">
                    {item.title}
                  </h3>
                  <p className="mt-3.5 text-[15px] leading-[23.25px] text-[#51696B]">
                    {item.description}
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
