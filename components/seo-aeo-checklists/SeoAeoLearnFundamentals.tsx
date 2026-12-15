import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
    >
      <path
        d="M3.25 8h9.5m0 0L9 4.25M12.75 8 9 11.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const FUNDAMENTAL_GUIDES = [
  {
    eyebrow: "Learn",
    title: "SEO fundamentals",
    description: "How search engines find and rank pages.",
    href: "/seo-fundamentals",
    image: "/images/seo/16.png",
    imageAlt:
      "Two specialists reviewing search engine optimization concepts on a laptop at a desk",
  },
  {
    eyebrow: "Learn",
    title: "AEO guide",
    description: "How answer engines choose what to quote.",
    href: "/aeo-guide",
    image: "/images/seo/17.png",
    imageAlt:
      "Team members discussing answer engine citation criteria while reviewing notes",
  },
  {
    eyebrow: "Learn",
    title: "GEO guide",
    description: "Visibility in generative AI search.",
    href: "/geo-guide",
    image: "/images/seo/18.png",
    imageAlt:
      "Colleagues reviewing generative search performance charts in a meeting room",
  },
  {
    eyebrow: "Learn",
    title: "AI search glossary",
    description: "Plain definitions of the terms used here.",
    href: "/ai-search-glossary",
    image: "/images/seo/19.png",
    imageAlt:
      "Team discussing AI search terminology in front of a digital display",
  },
] as const;

/** Section 13 — LEARN THE FUNDAMENTALS (Want the why behind each check?) */
export default function SeoAeoLearnFundamentals() {
  return (
    <section
      id="learn-the-fundamentals"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[700px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Learn the fundamentals
          </p>

          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
            Want the why behind each check?
          </h2>

          <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            The checklists tell you what to do. These guides explain the ideas
            behind them.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {FUNDAMENTAL_GUIDES.map(
            ({ eyebrow, title, description, href, image, imageAlt }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A3D44]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#0E7A72]">
                      {eyebrow}
                    </p>

                    <h3 className="mt-1.5 text-[15px] font-bold leading-[20px] text-[#07282C]">
                      {title}
                    </h3>

                    <p className="mt-1.5 text-[12px] leading-[18px] text-[#51696B]">
                      {description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-bold leading-[18px] text-[#0E7A72]">
                    <span>Read the guide</span>
                    <ArrowRightIcon />
                  </div>
                </div>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
