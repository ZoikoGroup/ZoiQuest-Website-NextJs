import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/contact-support/";
const ICON = "/images/contact-support/icons/";

const CARDS = [
  {
    title: "Help center",
    description: "Troubleshooting answers, organised by symptom.",
    cta: "Find an answer",
    href: "/help-center",
    image: "self-help-center.webp",
    icon: "self-help.svg",
  },
  {
    title: "Documentation",
    description: "Step-by-step guides for using the product.",
    cta: "Read the guides",
    href: "/documentation",
    image: "self-documentation.webp",
    icon: "self-docs.svg",
  },
] as const;

export default function SelfServiceFirst() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[740px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Before you write
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="The answer may already be written"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
              Reviewed answers and guides can be faster than waiting for a
              reply.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.06 * i}>
              <Link
                href={card.href}
                className="group relative flex h-[380px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#07282C] p-8 text-white"
              >
                <Image
                  src={`${IMG}${card.image}`}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 20%, rgba(7, 40, 44, 0.95) 70%)",
                  }}
                />
                <div className="relative z-10 flex flex-col gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-white/14 backdrop-blur-sm">
                    <Image
                      src={`${ICON}${card.icon}`}
                      alt=""
                      width={24}
                      height={24}
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-[24px] font-extrabold leading-[1.2] text-white">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[#D2E6E6]">
                    {card.description}
                  </p>
                  <div className="inline-flex items-center gap-2 text-[16px] font-bold text-[#00C8B8]">
                    <span>{card.cta}</span>
                    <Image
                      src={`${ICON}link-arrow-mint.svg`}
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
