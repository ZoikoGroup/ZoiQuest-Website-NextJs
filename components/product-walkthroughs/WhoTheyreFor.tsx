import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/product-walkthroughs/";
const ICON = "/images/product-walkthroughs/icons/";

const ROLES = [
  {
    title: "Buyers & evaluators",
    description: "Understand what a task looks like before a demo.",
    image: "role-buyers.webp",
    icon: "role-buyers.svg",
  },
  {
    title: "Analysts",
    description: "Read visibility panels without over-reading them.",
    image: "role-analysts.webp",
    icon: "role-analysts.svg",
  },
  {
    title: "Content leads",
    description: "Tell mentions, citations and referrals apart.",
    image: "role-content.webp",
    icon: "role-content.svg",
  },
  {
    title: "Developers",
    description: "Understand API scope and webhook states.",
    image: "role-developers.webp",
    icon: "role-developers.svg",
  },
  {
    title: "Workspace admins",
    description: "See how team boundaries and roles work.",
    image: "role-admins.webp",
    icon: "role-admins.svg",
  },
  {
    title: "Risk & governance",
    description: "Read provenance, audit and data-rights records.",
    image: "role-governance.webp",
    icon: "role-governance.svg",
  },
] as const;

export default function WhoTheyreFor() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Who they&apos;re for
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Walkthroughs for every kind of reader"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
              Pick the role closest to yours. Everything here is public: no
              sign-in, no sales call.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((role, i) => (
            <Reveal key={role.title} delay={0.04 * i}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative h-[249px] w-full overflow-hidden bg-[#E9F1F1]">
                  <Image
                    src={`${IMG}${role.image}`}
                    alt={role.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={`${ICON}${role.icon}`}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                      {role.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.55] text-[#51696B]">
                    {role.description}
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
