import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CARDS = [
  {
    icon: "/images/improve-local-presence/icons/identity-storefront.svg",
    title: "Storefront",
    text: "Customers visit a staffed place.",
    tag: "Address may show",
    mutedTag: false,
    dashed: false,
  },
  {
    icon: "/images/improve-local-presence/icons/identity-service-area.svg",
    title: "Service area",
    text: "You travel to customers.",
    tag: "Address often hidden",
    mutedTag: false,
    dashed: false,
  },
  {
    icon: "/images/improve-local-presence/icons/identity-hybrid.svg",
    title: "Hybrid",
    text: "Both a place and a service area.",
    tag: "Depends on provider",
    mutedTag: false,
    dashed: false,
  },
  {
    icon: "/images/improve-local-presence/icons/identity-unknown.svg",
    title: "Ineligible or unknown",
    text: "Doesn’t qualify, or can’t be confirmed.",
    tag: "Not shown",
    mutedTag: true,
    dashed: true,
  },
];

/** Section 06 — IDENTITY (What kind of local business are you?) */
export default function BusinessIdentity() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[820px] flex-col items-center gap-[14.9px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Business identity
            </p>
            <SplitText
              as="h2"
              text="What kind of local business are you?"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              The answer decides what can be listed, and whether an address can
              appear at
              <br className="hidden md:inline" /> all.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-[420fr_788fr]">
          <Reveal>
            <div
              className="relative h-[340px] w-full overflow-hidden rounded-[28px] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[420px] lg:h-[460px]"
              style={{
                backgroundImage:
                  "linear-gradient(155deg, #0F5058 0%, #07282C 100%)",
              }}
            >
              <Image
                src="/images/improve-local-presence/identity-flower-shop.png"
                alt="Shop owner standing in the doorway of a flower shop"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
              <div className="absolute bottom-5 left-5 flex h-[47px] w-[264px] items-center rounded-[16px] bg-white px-[18px] py-4 shadow-[0_12px_30px_rgba(7,40,44,0.16)] sm:w-[300px]">
                <span className="text-[12px] font-semibold leading-[15.3px] text-[#4A5F62]">
                  Legal and trading names can differ
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CARDS.map((card, i) => (
              <Reveal key={card.title} delay={i * 70} className="h-full">
                <article
                  className={`flex h-full min-h-[222px] flex-col items-start rounded-[20px] border bg-white p-[25px] ${
                    card.dashed
                      ? "border-dashed border-[#DCE8E8]"
                      : "border-[#DCE8E8]"
                  }`}
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>
                  <h3 className="mt-4 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[15px] leading-6 text-[#4A5F62]">
                    {card.text}
                  </p>
                  <span
                    className={`mt-5 inline-flex h-[27px] items-center rounded-[8px] px-2.5 text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.04em] ${
                      card.mutedTag
                        ? "bg-[#EEF1F1] text-[#5B6B6D]"
                        : "bg-[#E0F4F1] text-[#10535A]"
                    }`}
                  >
                    {card.tag}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={160}>
          <div className="mt-12 flex min-h-[72px] items-center gap-4 rounded-[20px] bg-[#10535A] px-8 py-5 lg:mt-16">
            <Image
              src="/images/improve-local-presence/icons/identity-info.svg"
              alt=""
              width={22}
              height={22}
              unoptimized
              className="size-[22px] shrink-0"
            />
            <p className="text-[16px] leading-6 text-white">
              <strong className="font-bold">
                Duplicates are not auto-merged.
              </strong>{" "}
              Each location keeps a unique identity, and merging needs ownership
              and consent.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
