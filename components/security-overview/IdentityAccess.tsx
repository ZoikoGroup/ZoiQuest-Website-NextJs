import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/security-overview/";
const ICON = "/images/security-overview/icons/";

const CONTROLS = [
  {
    icon: `${ICON}identity-auth.svg`,
    title: "Authentication options",
    text: "Enterprise sign-in and multi-factor options depend on your plan and release, and are validated before we list them.",
  },
  {
    icon: `${ICON}identity-roles.svg`,
    title: "Roles & object permissions",
    text: "Least privilege by design, checked on the server at the moment of access and never in the browser.",
  },
  {
    icon: `${ICON}identity-session.svg`,
    title: "Session lifecycle",
    text: "Session and revocation requirements are explained here. We publish no specific timeout values.",
  },
] as const;

export default function IdentityAccess() {
  return (
    <section id="identity-access" className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="min-w-0 lg:col-span-6">
            <div className="relative h-[320px] overflow-hidden rounded-[20px] sm:h-[420px] lg:h-[470px]">
              <Image
                src={`${IMG}identity-access.webp`}
                alt="Identity and workspace authorization verification"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Identity &amp; access
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Signing in doesn't grant permission"
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.08}>
              <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
                We describe identity, session, tenant and object-level
                authorization as separate controls, so a single sign-in claim
                never implies workspace access.
              </p>
            </Reveal>

            <div className="mt-8 flex flex-col gap-5">
              {CONTROLS.map((item, i) => (
                <Reveal key={item.title} delay={0.06 * i}>
                  <div className="flex items-start gap-4">
                    <div className="flex size-[46px] shrink-0 items-center justify-center rounded-[12px] border border-[#E3ECEC] bg-white">
                      <Image
                        src={item.icon}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[19px] font-bold text-[#0C2E30]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-[1.6] text-[#51696B]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
