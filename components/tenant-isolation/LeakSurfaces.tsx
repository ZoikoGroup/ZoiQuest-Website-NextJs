import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SURFACES: { title: string; description: ReactNode; icon: string }[] = [
  {
    title: "Web & direct links",
    description: (
      <>
        Owner and scope are checked on
        <br className="hidden xl:inline" /> the server for every URL, not just
        in
        <br className="hidden xl:inline" /> the interface.
      </>
    ),
    icon: "/images/tenant-isolation/icons/surface-1.svg",
  },
  {
    title: "API & webhooks",
    description: (
      <>
        Events are scoped and verified.
        <br className="hidden xl:inline" /> Retries stop at revoked
        <br className="hidden xl:inline" /> destinations.
      </>
    ),
    icon: "/images/tenant-isolation/icons/surface-2.svg",
  },
  {
    title: "Search & suggestions",
    description: (
      <>
        Autocomplete, filters and hit
        <br className="hidden xl:inline" /> counts are tenant-aware, so they
        <br className="hidden xl:inline" /> never hint at another tenant&apos;s
        data.
      </>
    ),
    icon: "/images/tenant-isolation/icons/surface-3.svg",
  },
  {
    title: "AI retrieval",
    description: (
      <>
        Embeddings, context, answers,
        <br className="hidden xl:inline" /> citations and feedback stay within
        <br className="hidden xl:inline" /> the approved tenant.
      </>
    ),
    icon: "/images/tenant-isolation/icons/surface-4.svg",
  },
  {
    title: "Exports & downloads",
    description: (
      <>
        The resource, the job and the
        <br className="hidden xl:inline" /> download link are each authorized,
        <br className="hidden xl:inline" /> and still valid later.
      </>
    ),
    icon: "/images/tenant-isolation/icons/surface-5.svg",
  },
  {
    title: "Caches & logs",
    description: (
      <>
        CDN, response and browser caches
        <br className="hidden xl:inline" /> are never mixed across tenants.
        <br className="hidden xl:inline" /> Logs keep prompts and IDs out of
        <br className="hidden xl:inline" /> analytics.
      </>
    ),
    icon: "/images/tenant-isolation/icons/surface-6.svg",
  },
  {
    title: "Background jobs",
    description: (
      <>
        Scheduled exports and delayed
        <br className="hidden xl:inline" /> callbacks check entitlement again
        <br className="hidden xl:inline" /> before they run.
      </>
    ),
    icon: "/images/tenant-isolation/icons/surface-7.svg",
  },
  {
    title: "Backups & restore",
    description: (
      <>
        Restored data must never reappear
        <br className="hidden xl:inline" /> in another tenant, or under grants
        <br className="hidden xl:inline" /> that have expired.
      </>
    ),
    icon: "/images/tenant-isolation/icons/surface-8.svg",
  },
];

/** Section 07 — Surfaces to govern (Isolation has to hold on every path, not just the screen) */
export default function LeakSurfaces() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[540px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Surfaces to govern
              </p>

              <SplitText
                as="h2"
                lines={["Isolation has to hold on every", "path, not just the screen"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[38px] xl:leading-[44px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[13px] leading-[22px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[17px] min-[1400px]:leading-[28px] min-[1400px]:tracking-normal">
              <span className="lg:whitespace-nowrap">
                Each surface below is a place where data from one tenant could
                leak
              </span>
              <br className="hidden lg:inline" /> to another, so each needs its
              own checks and its own tests.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4 min-[1400px]:gap-5">
          {SURFACES.map((surface, index) => (
            <Reveal key={surface.title} delay={index * 45}>
              <div className="flex h-full flex-col rounded-[18px] border border-[#E3ECEC] bg-white p-3.5 min-[1400px]:p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#E2F7F4]">
                  <Image
                    src={surface.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>

                <h3 className="mt-3.5 text-[17px] font-bold leading-[23px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                  {surface.title}
                </h3>

            <p className="mt-3 text-[10.5px] leading-[17.5px] tracking-[-0.02em] text-[#51696B] min-[1400px]:text-[13.5px] min-[1400px]:leading-[21.5px] min-[1400px]:tracking-[-0.015em]">
                  {surface.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
