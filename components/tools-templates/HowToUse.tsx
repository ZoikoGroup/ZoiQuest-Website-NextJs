import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STEPS = [
  {
    step: "01",
    title: "Pick a template",
    description: "By goal, role or category.",
    icon: "/images/tools-templates/icons/use-1.svg",
  },
  {
    step: "02",
    title: "Read the guide",
    description: "Purpose, fields and limits.",
    icon: "/images/tools-templates/icons/use-2.svg",
  },
  {
    step: "03",
    title: "Gather evidence",
    description: "From your own tools and pages.",
    icon: "/images/tools-templates/icons/use-3.svg",
  },
  {
    step: "04",
    title: "Fill it in",
    description: "Mark anything you couldn't verify.",
    icon: "/images/tools-templates/icons/use-4.svg",
  },
  {
    step: "05",
    title: "Review & share",
    description: "Have someone check it first.",
    icon: "/images/tools-templates/icons/use-5.svg",
    highlighted: true,
  },
];

/** Section 10 — How to use a template (Five steps from blank page to shared result) */
export default function HowToUse() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:shrink-0 lg:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / How to use a template
              </p>

              <SplitText
                as="h2"
                lines={["Five steps from blank page to", "shared result"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px] lg:leading-[48px] xl:text-[46px] xl:leading-[52px] min-[1400px]:text-[48px] min-[1400px]:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#B7CCCD] lg:text-[15.5px] min-[1400px]:text-[17px] lg:leading-[28px] lg:whitespace-nowrap">
              Everything happens on your side. Nothing is sent to us.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-[1fr_360px] min-[1400px]:grid-cols-[808px_420px] min-[1400px]:justify-between">
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 45}>
                <li
                  className={`flex h-full min-h-[160px] flex-col justify-between rounded-[16px] border p-[22px] ${
                    item.highlighted
                      ? "border-[#10535A] bg-[#10535A]"
                      : "border-[#1E4448] bg-[#133236]"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] ${
                        item.highlighted ? "bg-white/[0.14]" : "bg-[#1B4A4F]"
                      }`}
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-[22px]"
                      />
                    </span>

                    <span
                      className={`text-[14px] font-bold leading-[19.12px] ${
                        item.highlighted ? "text-[#B7E4DF]" : "text-[#7FA3A5]"
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-[19px] font-bold leading-[25.95px] text-white">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1 text-[15px] leading-[22.5px] ${
                        item.highlighted ? "text-[#D2E6E6]" : "text-[#B7CCCD]"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={90}>
            <div className="relative aspect-[420/331] h-full min-h-[260px] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/tools-templates/how-to-use.webp"
                alt="Using a template locally on your own side"
                fill
                sizes="(min-width: 1400px) 420px, (min-width: 1024px) 360px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
