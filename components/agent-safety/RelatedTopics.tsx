import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/home";
import { ArrowRightIcon } from "./icons";
import { CONTAINER, CenteredIntro, Lines } from "./ui";

const RELATED = [
  {
    tag: "01 · GOVERNANCE",
    title: "Audit & decision trail",
    description: ["What records contain and how", "they're retrieved."],
    image: "/images/agent-safety/related-audit-trail.webp",
    alt: "Two people reviewing logs on a laptop",
    href: "/audit-and-decision",
  },
  {
    tag: "02 · GOVERNANCE",
    title: "Data rights & licensing",
    description: ["Entitlements and purpose limits on", "data."],
    image: "/images/agent-safety/related-data-rights.webp",
    alt: "Laptop beside law books and a balance scale",
    href: "/data-rights-and-licensing",
  },
  {
    tag: "03 · SECURITY",
    title: "Tenant isolation",
    description: ["Logical and rights boundaries", "between tenants."],
    image: "/images/agent-safety/related-tenant-isolation.webp",
    alt: "Colleagues reviewing documents at a desk",
    href: "/tenant-isolation",
  },
  {
    tag: "04 · PRIVACY",
    title: "Privacy center",
    description: ["Notices and individual rights", "requests."],
    image: "/images/agent-safety/related-privacy-center.webp",
    alt: "A document being stamped beside a laptop",
    href: "/privacy-center",
  },
];

/** Section 10 — Related trust topics (Where the detail lives) */
export default function RelatedTopics() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <CenteredIntro
          eyebrow="Related trust topics"
          title="Where the detail lives"
          lead={
            <Lines
              lines={[
                "This page owns action safeguards. Records, rights and boundaries each have",
                "their own page.",
              ]}
            />
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] xl:grid-cols-4">
          {RELATED.map((card, i) => (
            <Reveal key={card.title} delay={i * 60} className="h-full">
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white transition-colors hover:border-[#00C8B8]"
              >
                <div className="relative aspect-[293/184] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1280px) 295px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.1em] text-[#0A6B66]">
                    {card.tag}
                  </p>
                  <h3 className="mt-3 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                    {card.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[15px] leading-6 text-[#51696B]">
                    <Lines lines={card.description} />
                  </p>
                  <span className="mt-5 flex items-center gap-2 text-[16px] font-bold text-[#0A6B66]">
                    Read
                    <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
