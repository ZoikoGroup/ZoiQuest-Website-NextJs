import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/contact-support/";
const ICON = "/images/contact-support/icons/";

const CHANNELS = [
  {
    title: "Email",
    description: "support.zoiquest.com",
    status: "Being verified",
    statusTone: "amber",
    highlightBorder: false,
    image: "channel-email.webp",
    icon: "channel-email.svg",
  },
  {
    title: "Request form",
    description: "Needs a live intake system first.",
    status: "Not yet available",
    statusTone: "muted",
    highlightBorder: false,
    image: "channel-form.webp",
    icon: "channel-form.svg",
  },
  {
    title: "Live chat",
    description: "Only once it's staffed.",
    status: "Not offered",
    statusTone: "muted",
    highlightBorder: false,
    image: "channel-chat.webp",
    icon: "channel-chat.svg",
  },
  {
    title: "Phone",
    description: "No number is published.",
    status: "Not offered",
    statusTone: "muted",
    highlightBorder: false,
    image: "channel-phone.webp",
    icon: "channel-phone.svg",
  },
  {
    title: "Security route",
    description: "[SECURITY CONTACT]",
    status: "Being verified",
    statusTone: "amber",
    highlightBorder: true,
    image: "channel-security.webp",
    icon: "channel-security.svg",
  },
] as const;

export default function ChannelDirectory() {
  return (
    <section id="channels" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[638px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Step 2 · Channels
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Ways to reach us, and what's ready"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[535px] text-[17px] leading-[1.65] text-[#51696B]">
              Each channel shows its real status. Contact details appear only
              after the owning team confirms them.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {CHANNELS.map((channel, i) => (
            <Reveal key={channel.title} delay={0.05 * i}>
              <article
                className={`flex h-full flex-col overflow-hidden rounded-[18px] border bg-white ${
                  channel.highlightBorder
                    ? "border-[#F2C9B5]"
                    : "border-[#E3ECEC]"
                }`}
              >
                <div className="relative h-[172px] w-full overflow-hidden bg-[#E9F1F1]">
                  <Image
                    src={`${IMG}${channel.image}`}
                    alt={channel.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-[22px]">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={`${ICON}${channel.icon}`}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5 shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                        {channel.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-[15px] leading-[1.5] text-[#51696B]">
                      {channel.description}
                    </p>
                  </div>

                  <div className="pt-2">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[12px] font-bold ${
                        channel.statusTone === "amber"
                          ? "bg-[#FFF4D6] text-[#7A5A00]"
                          : "bg-[#EEF3F3] text-[#51696B]"
                      }`}
                    >
                      {channel.status}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
