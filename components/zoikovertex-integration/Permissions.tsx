import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/zoikovertex-integration/";
const ICON = "/images/zoikovertex-integration/icons/";

const PERMISSION_ITEMS = [
  {
    title: "Customer contract",
    description: "Each product has its own agreement.",
    icon: "perm-contract.svg",
  },
  {
    title: "Workspace membership",
    description: "Being in a ZoiQuest workspace isn't being in ZoikoVertex.",
    icon: "perm-workspace.svg",
  },
  {
    title: "Brand access",
    description: "Permission for one brand doesn't cover another.",
    icon: "perm-brand.svg",
  },
  {
    title: "Destination",
    description: "Each site or channel is authorized separately.",
    icon: "perm-destination.svg",
  },
  {
    title: "Action permission",
    description: "The specific change must be allowed, with an expiry.",
    icon: "perm-action.svg",
  },
] as const;

export default function Permissions() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_508px] lg:gap-16">
          <div className="max-w-[668px]">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Permissions
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Five separate permissions, none inherited" />
            </h2>
            <Reveal delay={120}>
              <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
                Each one has its own owner and expiry date. If any is missing,
                the action doesn&apos;t happen.
              </p>
            </Reveal>

            <ul className="mt-8 divide-y divide-[#EDF3F3] border-t border-[#EDF3F3]">
              {PERMISSION_ITEMS.map((item, idx) => (
                <Reveal key={item.title} delay={150 + idx * 45}>
                  <li className="flex items-start gap-4 py-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#E2F7F4]">
                      <Image
                        src={`${ICON}${item.icon}`}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#0C2E30]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm leading-[1.55] text-[#4C6669]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={160}>
            <div className="relative h-[380px] w-full overflow-hidden rounded-[32px] sm:h-[508px]">
              <Image
                src={`${IMG}permissions-visual.webp`}
                alt="Independent boundary verification across five separate permissions"
                fill
                sizes="(max-width: 1024px) 100vw, 508px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
