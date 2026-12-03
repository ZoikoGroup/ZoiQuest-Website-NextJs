import Image from "next/image";
import { SplitText } from "@/components/home";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { LayersIcon, LockIcon } from "@/components/technical-site-audits/icons";

const FEATURES = [
  { Icon: LayersIcon, title: "Distinct layers", text: "Public and private, never fused." },
  { Icon: ShieldCheckIcon, title: "Permission first", text: "Checked before any combination." },
  { Icon: FileSearchIcon, title: "Lineage explained", text: "Provenance on every source." },
  { Icon: LockIcon, title: "Rights stay separate", text: "Owning isn't licensing to reuse." },
];

/** Section 1 — Hero (put private evidence in its proper context) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#0A3A40] bg-gradient-to-br from-[#072B30] via-[#09383E] to-[#0A3A40] lg:rounded-b-[80px]">

      <div className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pb-[72px] lg:pt-[120px]">
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_550px] xl:gap-10 min-[1440px]:gap-14">
          <div className="flex flex-col items-start gap-5">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#8FE0D6]">
              Private evidence · Rights-aware discovery intelligence
            </p>
            <SplitText
              as="h1"
              immediate
              lines={["Put private", "evidence in its", "proper context."]}
              className="text-[34px] font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px] lg:leading-[76px] xl:text-[56px] xl:leading-[1.04] min-[1440px]:text-[72px] min-[1440px]:leading-[76px] lg:[&>span]:whitespace-nowrap"
            />
            <p
              className="animate-zq-fade-up max-w-[580px] text-lg leading-8 text-[#CFE7E4] sm:text-[20px]"
              style={{ animationDelay: "260ms" }}
            >
              Useful decisions may draw on both published market signals and
              information your organization is authorized to use. ZoiQuest is
              designed to keep those sources distinct, explain their
              provenance, and check permission before any combined
              interpretation.
            </p>
            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 pt-3"
              style={{ animationDelay: "380ms" }}
            >
              <PrimaryButton href="/#data-trust">Explore Data &amp; Trust</PrimaryButton>
              <GhostButton href="/#book-demo">Book a demo</GhostButton>
            </div>
          </div>

          <div
            className="animate-zq-fade-up w-full max-w-[550px] justify-self-end rounded-[24px] border border-white/10 bg-white/[0.04] p-3 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.5)] sm:p-[17px]"
            style={{ animationDelay: "200ms" }}
          >
            <div className="relative h-[320px] w-full overflow-hidden rounded-[22px] sm:h-[480px] xl:h-[557px]">
              <Image
                src="/images/private-evidence-overlay/hero-private-evidence-review.webp"
                alt="Two colleagues in a glass-walled meeting room, one holding up a printed pie chart beside their laptops"
                fill
                preload
                sizes="(max-width: 1280px) 100vw, 516px"
                className="object-cover object-left"
              />
            </div>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8 lg:pt-12">
          {FEATURES.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3">
              <Icon className="mt-0.5 size-[22px] shrink-0 text-[#00C8B8]" />
              <div>
                <p className="text-[15px] font-semibold leading-6 text-white">{title}</p>
                <p className="text-[13px] leading-5 text-[#B8D6D3]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
