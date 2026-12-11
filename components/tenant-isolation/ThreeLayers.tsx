import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const LAYERS: {
  badge: string;
  title: string;
  description: ReactNode;
  note: string;
  image: string;
  icon: string;
}[] = [
  {
    badge: "Layer 1",
    title: "Tenant membership",
    description: (
      <>
        The person is an authenticated member of the
        <br className="hidden xl:inline" /> active tenant or workspace.
      </>
    ),
    note: "Being a member of A never gives access to B",
    image: "/images/tenant-isolation/layer-1.png",
    icon: "/images/tenant-isolation/icons/layer-1.svg",
  },
  {
    badge: "Layer 2",
    title: "Per-user role",
    description: (
      <>
        A role is a named set of actions within a scope,
        <br className="hidden xl:inline" /> granted on least privilege.
      </>
    ),
    note: "A role label isn't the final policy",
    image: "/images/tenant-isolation/layer-2.png",
    icon: "/images/tenant-isolation/icons/layer-2.svg",
  },
  {
    badge: "Layer 3",
    title: "Object & action policy",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Each record has an accountable owner tenant and
        </span>
        <br className="hidden xl:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          a policy for every action on it, checked on the
        </span>
        <br className="hidden xl:inline" /> server.
      </>
    ),
    note: "A tenant ID sent by the browser is never proof",
    image: "/images/tenant-isolation/layer-3.png",
    icon: "/images/tenant-isolation/icons/layer-3.svg",
  },
];

/** Section 02 — Three layers (A role alone never grants access) */
export default function ThreeLayers() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[500px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Three layers
              </p>

              <SplitText
                as="h2"
                lines={["A role alone never grants", "access"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[14.5px] leading-[24px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[17px] min-[1400px]:leading-[28px] min-[1400px]:tracking-normal">
              <span className="lg:whitespace-nowrap">
                An action is allowed only when all three layers agree. Each
                layer has
              </span>
              <br className="hidden lg:inline" /> its own qualifier, and none of
              them is enough on its own.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-[64px] lg:grid-cols-3">
          {LAYERS.map((layer, index) => (
            <Reveal key={layer.badge} delay={index * 60}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative aspect-[395/247] w-full">
                  <Image
                    src={layer.image}
                    alt={layer.title}
                    fill
                    sizes="(min-width: 1280px) 395px, (min-width: 1024px) 30vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 inline-flex h-7 items-center rounded-full bg-white px-2.5 text-[12px] font-bold leading-[16.39px] text-[#10535A]">
                    {layer.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 min-[1400px]:p-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <Image
                        src={layer.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-[22px] shrink-0"
                      />
                      <h3 className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                        {layer.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-[12px] leading-[19.5px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[14px] min-[1400px]:leading-[22.5px] min-[1400px]:tracking-[-0.015em]">
                      {layer.description}
                    </p>
                  </div>

                  <p className="mt-6 text-[13px] font-semibold leading-[17.76px] text-[#0A6B66]">
                    {layer.note}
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
