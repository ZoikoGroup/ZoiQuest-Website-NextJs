import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/contact-support/";
const ICON = "/images/contact-support/icons/";

const CARDS = [
  {
    title: "Forms that guide you",
    description: "Clear labels, and errors that explain how to fix them.",
    image: "acc-forms.webp",
    icon: "acc-forms.svg",
  },
  {
    title: "Ask for assistance",
    description:
      "An accessibility route will list only the options we can truly offer.",
    image: "acc-assistance.webp",
    icon: "acc-assistance.svg",
  },
  {
    title: "Works on any screen",
    description: "One column at 320px, with nothing sticky covering the form.",
    image: "acc-screen.webp",
    icon: "acc-screen.svg",
  },
] as const;

export default function AccessibleContact() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="max-w-[638px]">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Accessible contact
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Reaching us should be easy for everyone"
            className={`mt-3 ${H2}`}
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.05 * i}>
              <article className="group relative flex h-[400px] flex-col justify-end overflow-hidden rounded-[20px] bg-[#07282C] p-7 text-white">
                <Image
                  src={`${IMG}${card.image}`}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 25%, rgba(7, 40, 44, 0.95) 68%)",
                  }}
                />
                <div className="relative z-10 flex flex-col gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-white/14 backdrop-blur-sm">
                    <Image
                      src={`${ICON}${card.icon}`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-[19px] font-bold leading-[1.3] text-white">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[#D2E6E6]">
                    {card.description}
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
