import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/release-notes/";
const ICON = "/images/release-notes/icons/";

const CHANNELS = [
  {
    image: `${IMG}channel-rss-feed.webp`,
    icon: `${ICON}channel-rss.svg`,
    title: "RSS feed",
  },
  {
    image: `${IMG}channel-email-digest.webp`,
    icon: `${ICON}channel-email.svg`,
    title: "Email digest",
  },
  {
    image: `${IMG}channel-in-product.webp`,
    icon: `${ICON}channel-in-product.svg`,
    title: "In-product notices",
  },
] as const;

export default function StayInformed() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Stay informed
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Updates will come to you, once they can"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[17px] leading-[1.65] text-[#51696B]">
              We won&apos;t offer a subscribe button until updates are actually
              sent, and corrections reach subscribers too.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CHANNELS.map((channel, i) => (
            <Reveal key={channel.title} delay={0.06 * i}>
              <article className="relative flex h-[380px] flex-col justify-end overflow-hidden rounded-[20px]">
                <Image
                  src={channel.image}
                  alt={channel.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 25%, rgba(7, 40, 44, 0.95) 68%)",
                  }}
                />
                <div className="relative z-10 flex flex-col gap-3 p-7">
                  <div className="flex size-11 items-center justify-center rounded-[12px] bg-white/14">
                    <Image
                      src={channel.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                    />
                  </div>
                  <h3 className="text-[19px] font-bold text-white">
                    {channel.title}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
