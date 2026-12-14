import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/contact-support/icons/";

const HAVE_READY = [
  "The exact error wording",
  "What you were trying to do",
  "Product version and browser",
  "A masked invoice reference, for billing",
] as const;

const NEVER_SHARE = [
  "Passwords or one-time codes",
  "API keys, tokens or cookies",
  "Full card or bank numbers",
  "Customer data or unredacted logs",
] as const;

export default function PrepareDontShare() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#00C8B8]">
              / Getting ready
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="What to have ready, and what to keep to yourself"
            className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col gap-3.5 rounded-[20px] border border-[#1E4448] bg-[#133236] p-7">
              <div className="flex items-center gap-2.5">
                <Image
                  src={`${ICON}ready-header.svg`}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <h3 className="text-[19px] font-bold text-white">Have ready</h3>
              </div>

              <ul className="space-y-3.5 pt-1">
                {HAVE_READY.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[15px] text-[#C9DADB]"
                  >
                    <Image
                      src={`${ICON}ready-item.svg`}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col gap-3.5 rounded-[20px] border border-[#1E4448] bg-[#133236] p-7">
              <div className="flex items-center gap-2.5">
                <Image
                  src={`${ICON}never-header.svg`}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <h3 className="text-[19px] font-bold text-white">
                  Never share
                </h3>
              </div>

              <ul className="space-y-3.5 pt-1">
                {NEVER_SHARE.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[15px] text-[#C9DADB]"
                  >
                    <Image
                      src={`${ICON}never-item.svg`}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
