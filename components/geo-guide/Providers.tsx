import Image from "next/image";
import { Reveal } from "@/components/home";
import { GlobeIcon } from "./icons";
import { CONTAINER, Lines, SplitIntro } from "./ui";

const PROVIDERS = [
  {
    title: "Google",
    body: "Guidance for AI features in Search, built on Search Essentials.",
    image: "/images/geo-guide/provider-google.webp",
    alt: "Close-up of an email app interface with an AI inbox option",
  },
  {
    title: "Microsoft Bing",
    body: "AI performance reports in Webmaster Tools, some in preview.",
    image: "/images/geo-guide/provider-bing.webp",
    alt: "The Microsoft Copilot logo",
  },
  {
    title: "OpenAI",
    body: "Separate controls for its search crawler and other bots.",
    image: "/images/geo-guide/provider-openai.webp",
    alt: "A ChatGPT message box with the Search option selected",
  },
];

/** Section 06 — PROVIDER GUIDANCE (Read each provider's own words) */
export default function Providers() {
  return (
    <section
      id="provider-guidance"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          eyebrow="06 · Provider guidance"
          lines={["Read each provider’s own", "words"]}
          lead={
            <Lines
              lines={[
                "Features differ, some are in beta or only in certain markets, and they",
                "change often. We link to the original and say when we last checked.",
              ]}
            />
          }
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-[64px]">
          {PROVIDERS.map(({ title, body, image, alt }, i) => (
            <li key={title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                  <div className="relative aspect-[398/249] w-full">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1280px) 398px, (min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-6 pb-12 pt-6">
                    <h3 className="flex items-center gap-2.5 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      <GlobeIcon className="size-5 shrink-0 text-[#0A6B66]" />
                      {title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[23px] text-[#51696B]">
                      {body}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
