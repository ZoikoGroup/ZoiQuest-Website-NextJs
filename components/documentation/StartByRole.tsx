import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/documentation/";
const ICON = "/images/documentation/icons/";

const ROLES = [
  {
    title: "New to ZoiQuest",
    description: "What the product covers, and your first task.",
    cta: "Start here",
    href: "#getting-started",
    image: "role-new-to-zoiquest.webp",
    icon: "role-new.svg",
  },
  {
    title: "Analyst",
    description: "Research, reports and how to read the data.",
    cta: "Browse topics",
    href: "#topics",
    image: "role-analyst.webp",
    icon: "role-analyst.svg",
  },
  {
    title: "Team admin",
    description: "Roles, workspaces and access, set up with least privilege.",
    cta: "Browse topics",
    href: "#topics",
    image: "role-team-admin.webp",
    icon: "role-admin.svg",
  },
  {
    title: "Developer",
    description: "API, webhooks and integrations, once each one is released.",
    cta: "See what's available",
    href: "#code-examples",
    image: "role-developer.webp",
    icon: "role-developer.svg",
  },
] as const;

export default function StartByRole() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[580px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Start by role
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Where would you like to begin?"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[440px] text-[16px] leading-[1.6] text-[#51696B]">
              Each path collects the guides for one kind of reader. Paths fill in
              as guides are verified and published.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((role, i) => (
            <Reveal key={role.title} delay={0.05 * i}>
              <Link
                href={role.href}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E3ECEC] bg-[#F8FBFB] transition-all hover:border-[#BFDCD9] hover:bg-white hover:shadow-[0_14px_34px_rgba(7,40,44,0.06)]"
              >
                <div className="relative h-[220px] w-full overflow-hidden bg-[#E9F1F1]">
                  <Image
                    src={`${IMG}${role.image}`}
                    alt={role.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E2F7F4]">
                      <Image
                        src={`${ICON}${role.icon}`}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 text-[20px] font-bold leading-[1.3] text-[#0C2E30]">
                      {role.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.55] text-[#51696B]">
                      {role.description}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 text-[14px] font-bold text-[#0A6B66]">
                    <span>{role.cta}</span>
                    <Image
                      src={`${ICON}link-arrow.svg`}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
