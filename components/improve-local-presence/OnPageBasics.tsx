import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DETAILS = [
  {
    icon: "/images/improve-local-presence/icons/onpage-category.svg",
    title: "Category and services",
    text: "Your actual eligible category and truthful services, with no keyword stuffing.",
  },
  {
    icon: "/images/improve-local-presence/icons/onpage-hours.svg",
    title: "Hours and availability",
    text: "Regular, holiday and special hours, never an unsupported “open now”.",
  },
  {
    icon: "/images/improve-local-presence/icons/onpage-nap.svg",
    title: "Name, address, phone",
    text: "Consistent across eligible surfaces. Private contact details are withheld.",
  },
  {
    icon: "/images/improve-local-presence/icons/onpage-pages.svg",
    title: "Useful location pages",
    text: "Local pages and markup that match the facts shown on the page.",
  },
];

/** Section 10 — ON-PAGE BASICS (Get the basics true and consistent) */
export default function OnPageBasics() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_440px] lg:gap-12 xl:grid-cols-[1fr_480px] xl:gap-[88px]">
          <Reveal>
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Your website’s local details
              </p>
              <SplitText
                as="h2"
                lines={["Get the basics true and", "consistent"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="max-w-[660px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Accurate details, repeated the same way wherever they are
                eligible to
                <br className="hidden md:inline" /> appear.
              </p>

              <div className="mt-4 flex flex-col gap-6">
                {DETAILS.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                      <Image
                        src={item.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-[22px]"
                      />
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-6 text-[#4A5F62]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div
              className="relative h-[380px] w-full overflow-hidden rounded-[28px] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[500px] lg:h-[620px]"
              style={{
                backgroundImage:
                  "linear-gradient(155deg, #0F5058 0%, #07282C 100%)",
              }}
            >
              <Image
                src="/images/improve-local-presence/onpage-plant-shop.png"
                alt="Small shop facade crowded with plants and flowers"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
