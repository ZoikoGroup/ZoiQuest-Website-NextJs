import Link from "next/link";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { GlobeIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { FileTextIcon, IconTile } from "./icons";

const CARDS = [
  {
    Icon: FileTextIcon,
    title: "Methodology",
    text: "How translation, URL architecture, canonical and hreflang signals, source data and local observations are governed.",
    note: "Published, owned methodology page.",
    cta: "Explore the methodology",
    href: "/#data-methodology",
  },
  {
    Icon: ShieldCheckIcon,
    title: "Security & privacy",
    text: "Tenant separation, scoped permissions and no public account data. No precise location is ever requested on this page.",
    note: "Target WCAG 2.2 AA is a design standard, not a certification.",
    cta: "Security overview",
    href: "/#security-overview",
    featured: true,
  },
  {
    Icon: GlobeIcon,
    title: "Coverage & freshness",
    text: "Supported markets, languages and sources are disclosed per release—never assumed to be universal.",
    note: "Links to current published coverage only.",
    cta: "View coverage",
    href: "/#coverage-freshness",
  },
];

/** Section 14 — Method, security & coverage (trust you can follow up on) */
export default function Trust() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          center
          eyebrow="Method, security & coverage"
          title="Trust you can follow up on"
          intro="Links appear only where the published page and release flag are verified. We don't show certification badges we haven't earned."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-16">
          {CARDS.map(({ Icon, title, text, note, cta, href, featured }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div
                className={`flex h-full flex-col rounded-[20px] border bg-white p-7 ${
                  featured
                    ? "border-[#10535A] shadow-[0_24px_50px_-24px_rgba(7,40,44,0.35)]"
                    : "border-[#DCE8E8]"
                }`}
              >
                <IconTile>
                  <Icon className="size-5" />
                </IconTile>
                <h3 className="mt-5 text-xl font-semibold text-[#0C2E30]">{title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-[#51696B]">{text}</p>
                <p className="mt-3 flex-1 text-[13px] leading-5 text-[#466B6F]">{note}</p>
                <Link
                  href={href}
                  className={`mt-5 flex items-center justify-center rounded-full px-6 py-3.5 text-base font-semibold transition-colors ${
                    featured
                      ? "bg-[#10535A] text-white hover:bg-[#0C3E42]"
                      : "border border-[#DCE8E8] text-[#0C2E30] hover:border-[#00C8B8]"
                  }`}
                >
                  {cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
