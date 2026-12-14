import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/help-center/";
const ICON = "/images/help-center/icons/";

const SUGGESTED_LINKS = [
  { label: "Browse Reports & exports", href: "#topics" },
  { label: "Read the documentation", href: "/documentation" },
  { label: "Contact support", href: "/contact-support" },
] as const;

export default function SearchNoResults() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div className="mx-auto max-w-[1240px] rounded-[28px] bg-[#F4F8F8] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[minmax(0,556px)_1fr] xl:gap-14">
          <div className="space-y-6">
            <div className="space-y-4">
              <Reveal>
                <p className="text-[14px] font-bold text-[#0A6B66]">
                  / When nothing matches
                </p>
              </Reveal>
              <SplitText
                as="h2"
                text="No answer is never a dead end"
                className={H2}
              />
              <Reveal delay={0.1}>
                <p className="text-[17px] leading-[1.65] text-[#51696B]">
                  If search finds nothing, we say so plainly, keep your words
                  in the box and offer real next steps. We never pad results
                  with made-up suggestions.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.14}>
              <div className="rounded-[16px] border border-[#E3ECEC] bg-white p-[23px]">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={`${ICON}no-results-search.svg`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-[16px] font-bold text-[#0C2E30]">
                    No published answers for &quot;export stuck at 90%&quot;
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {SUGGESTED_LINKS.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="inline-flex h-[37px] items-center rounded-full border border-[#BFDCD9] px-[15px] text-[14px] font-bold text-[#0A6B66] transition-colors hover:bg-[#E2F7F4]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.16}>
            <div className="relative h-[300px] w-full overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white sm:h-[387px]">
              <Image
                src={`${IMG}no-results.webp`}
                alt="Helpful fallback paths when no published answer matches a search"
                fill
                sizes="(max-width: 1280px) 100vw, 516px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
