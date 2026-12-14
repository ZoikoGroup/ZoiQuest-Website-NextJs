import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/help-center/icons/";

const SYMPTOMS = [
  {
    title: "I can't sign in",
    description: "Sign-in errors and safe account recovery.",
    icon: "sym-sign-in.svg",
  },
  {
    title: "My invite link doesn't work",
    description: "Expired invitations and role mismatches.",
    icon: "sym-invite.svg",
  },
  {
    title: "A result is missing or old",
    description: "Filters, stale snapshots and coverage gaps.",
    icon: "sym-stale.svg",
  },
  {
    title: "A connected source stopped",
    description: "Permission denials, timeouts and delays.",
    icon: "sym-source.svg",
  },
  {
    title: "My export failed",
    description: "Download errors, formats and rights checks.",
    icon: "sym-export.svg",
  },
  {
    title: "I can't find a page or menu",
    description: "Missing menus and features not yet released.",
    icon: "sym-missing.svg",
  },
] as const;

export default function CommonSymptoms() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[638px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Start with the symptom
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="What's going wrong?"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[537px] text-[17px] leading-[1.65] text-[#51696B]">
              Pick the problem in your own words. Each shortcut will open
              reviewed answers once the support owner approves them.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SYMPTOMS.map((item, i) => (
            <Reveal key={item.title} delay={0.04 * i}>
              <Link
                href="#answer-anatomy"
                className="flex h-full flex-col justify-center gap-2 rounded-[18px] border border-[#E3ECEC] bg-white p-[22px] transition-colors hover:border-[#BFDCD9] hover:bg-[#F8FBFB]"
              >
                <div className="flex items-center gap-2.5">
                  <Image
                    src={`${ICON}${item.icon}`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                    {item.title}
                  </h3>
                </div>
                <p className="pl-[30px] text-[15px] leading-[1.5] text-[#51696B]">
                  {item.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
