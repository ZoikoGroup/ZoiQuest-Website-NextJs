import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/zoikovertex-integration/";
const ICON = "/images/zoikovertex-integration/icons/";

const SHARING_CONDITIONS = [
  {
    title: "Source rights",
    description: "Whether the data may be shared at all.",
    image: "sharing-rights.webp",
    icon: "sharing-rights.svg",
  },
  {
    title: "Privacy basis",
    description: "A lawful reason to process it.",
    image: "sharing-privacy.webp",
    icon: "sharing-privacy.svg",
  },
  {
    title: "Purpose",
    description: "Used only for the approved change.",
    image: "sharing-purpose.webp",
    icon: "sharing-purpose.svg",
  },
  {
    title: "Region",
    description: "Where the data may be stored.",
    image: "sharing-region.webp",
    icon: "sharing-region.svg",
  },
  {
    title: "Retention",
    description: "How long it's kept, and when it's deleted.",
    image: "sharing-retention.webp",
    icon: "sharing-retention.svg",
  },
] as const;

export default function DataSharing() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_514px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Data sharing
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Only the minimum, and only when allowed" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#4C6669]">
              Five conditions are checked independently before any data moves
              from ZoiQuest to ZoikoVertex. Customer data is never copied over
              wholesale.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SHARING_CONDITIONS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#DCE8E8] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="relative h-[160px] w-full overflow-hidden">
                  <Image
                    src={`${IMG}${item.image}`}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 240px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={`${ICON}${item.icon}`}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-base font-bold leading-[1.3] text-[#0C2E30]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-[1.55] text-[#4C6669]">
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
