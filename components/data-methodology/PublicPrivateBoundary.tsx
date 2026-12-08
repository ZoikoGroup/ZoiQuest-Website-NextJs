import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 14 — Public & private boundary (Customer evidence never appears here) */
export default function PublicPrivateBoundary() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
                / Public and private boundary
              </p>
              <SplitText
                as="h2"
                lines={["Customer evidence never", "appears here"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[588px] text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
                Public examples are synthetic. Tenant data is separate, governed
                by consent, retention and contractual rights, and no
                tenant-level value is in this page.
              </p>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="relative aspect-[588/440] w-full overflow-hidden rounded-[32px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
              <Image
                src="/images/data-methodology/boundary-building.png"
                alt="Building entrance"
                fill
                sizes="(min-width: 1400px) 588px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
