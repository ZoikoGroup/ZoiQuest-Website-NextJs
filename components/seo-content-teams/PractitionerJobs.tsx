import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow, H2 } from "@/components/rank-tracking/ui";

const JOBS = [
  {
    icon: "/images/seo-content-teams/icons/job-intent.svg",
    title: "Understand intent",
    body: (
      <>
        What people are really trying to do,
        <br className="hidden sm:inline" /> by topic and query.
      </>
    ),
    borderColor: "#10535A",
  },
  {
    icon: "/images/seo-content-teams/icons/job-diagnose.svg",
    title: "Diagnose gaps",
    body: (
      <>
        Why you may be missing from
        <br className="hidden sm:inline" /> results or answers.
      </>
    ),
    borderColor: "#00C8B8",
  },
  {
    icon: "/images/seo-content-teams/icons/job-prioritize.svg",
    title: "Prioritize work",
    body: (
      <>
        Which content and technical fixes
        <br className="hidden sm:inline" /> deserve attention.
      </>
    ),
    borderColor: "#8A6A30",
  },
  {
    icon: "/images/seo-content-teams/icons/job-communicate.svg",
    title: "Communicate it",
    body: (
      <>
        Evidence-limited recommendations
        <br className="hidden sm:inline" /> others can trust.
      </>
    ),
    borderColor: "#0A6B66",
  },
];

/** Section 2 — Your actual work (Four jobs, one evidence base) */
export default function PractitionerJobs() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-[14.9px] pt-[2.5px]">
            <Eyebrow>Your actual work</Eyebrow>
            <SplitText
              as="h2"
              text="Four jobs, one evidence base"
              className={H2}
            />
            <p className="max-w-[798px] pt-[1.1px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              The day-to-day of SEO and content — supported with evidence, not
              replaced by
              <br className="hidden md:inline" /> automation.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {JOBS.map((item, i) => (
            <Reveal key={item.title} delay={i * 75} className="h-full">
              <article
                className="flex h-full flex-col gap-[6px] rounded-[18px] border border-t-[4px] bg-white p-6 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(7,40,44,0.35)]"
                style={{ borderColor: item.borderColor }}
              >
                <div className="pb-[4.17px] pt-[6.02px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                    className="size-[28px]"
                  />
                </div>
                <h3 className="pt-[7px] text-[17px] font-bold leading-[18.36px] tracking-[-0.018em] text-[#0C2E30]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[22.4px] text-[#284648]">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
