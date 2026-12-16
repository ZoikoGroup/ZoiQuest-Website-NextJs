import Image from "next/image";
import { Reveal } from "@/components/home";
import { GlobeIcon } from "./icons";
import { CONTAINER, CardLines, Lines, SplitIntro } from "./ui";

const PROVIDERS = [
  {
    title: "Google AI features",
    body: ["AI Overviews and AI Mode in Google", "Search."],
    image: "/images/aeo-guide/provider-google.webp",
    alt: "Close-up of an email app interface with an AI inbox option",
  },
  {
    title: "Microsoft Copilot & Bing",
    body: ["AI answers in Bing and Copilot", "experiences."],
    image: "/images/aeo-guide/provider-copilot-bing.webp",
    alt: "The Microsoft Copilot logo",
  },
  {
    title: "ChatGPT search",
    body: ["Web answers with source links in", "ChatGPT."],
    image: "/images/aeo-guide/provider-chatgpt.webp",
    alt: "A ChatGPT message box with the Search option selected",
  },
  {
    title: "Other answer engines",
    body: ["Each has its own rules, or none", "published."],
    image: "/images/aeo-guide/provider-other-engines.webp",
    alt: "Two people reviewing information on a laptop at a café table",
  },
];

/** Section 08 — COMPARING PROVIDERS (Every provider works differently) */
export default function Providers() {
  return (
    <section
      id="comparing-providers"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          eyebrow="08 · Comparing providers"
          lines={["Every provider works", "differently"]}
          lead={
            <Lines
              lines={[
                "Features, coverage and reporting vary by provider and change often.",
                "Always check each provider’s current documentation.",
              ]}
            />
          }
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] xl:grid-cols-4">
          {PROVIDERS.map(({ title, body, image, alt }, i) => (
            <li key={title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                  <div className="relative aspect-[293/183] w-full">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1280px) 295px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-6 pb-8 pt-6">
                    {/* Titles reserve two lines on desktop so every
                        description starts at the same height. */}
                    <h3 className="flex items-start gap-2.5 text-[19px] font-bold leading-[25.95px] text-[#0C2E30] xl:min-h-[52px]">
                      <GlobeIcon className="mt-[3px] size-5 shrink-0 text-[#0A6B66]" />
                      {title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[23px] text-[#51696B] xl:mt-[22px]">
                      <CardLines lines={body} />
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
