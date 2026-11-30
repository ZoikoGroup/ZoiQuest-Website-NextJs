import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { BuildingIcon } from "@/components/rank-tracking/icons";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";
import { BadgeCheckIcon } from "@/components/technical-site-audits/icons";
import { IconTile, MapPinIcon } from "./icons";

const TRACKED = [
  { Icon: MapPinIcon, title: "Local pack", text: "What appeared for a place and a query—an observation, not an ownership claim." },
  { Icon: BuildingIcon, title: "Entity", text: "How a business is recognized across sources, kept distinct from its listing." },
  { Icon: BadgeCheckIcon, title: "Listing status", text: "Official, verifiable details kept apart from observed ones." },
];

/** Section 5 — Local SEO (local results depend on place) */
export default function LocalSeo() {
  return (
    <section id="local-seo" className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[88px]">
          <Reveal>
            <div className="flex flex-col gap-4">
              <Eyebrow>Local SEO</Eyebrow>
              <SplitText as="h2" lines={["Local results depend on", "place"]} className={H2_FIT} />
              <p className="text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                Results change with the searcher&apos;s location, query, device
                and source. Three things are tracked separately.
              </p>
              <ul className="mt-2 flex flex-col gap-3">
                {TRACKED.map(({ Icon, title, text }) => (
                  <li key={title} className="flex items-start gap-4 rounded-[16px] border border-[#DCE8E8] bg-white p-5">
                    <IconTile className="size-11">
                      <Icon className="size-5" />
                    </IconTile>
                    <div>
                      <p className="text-lg font-semibold text-[#0C2E30]">{title}</p>
                      <p className="mt-1 text-[15px] leading-6 text-[#51696B]">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="text-[13px] text-[#466B6F]">
                ZoiQuest does not claim business-profile editing or integration.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative h-[420px] overflow-hidden rounded-[18px] shadow-[0_30px_60px_-30px_rgba(7,40,44,0.45)] sm:h-[640px]">
              <Image
                src="/images/international-local-seo-v2/local-seo-blue-shopfront.webp"
                alt="Blue shopfront on a city street"
                fill
                sizes="(max-width: 1024px) 100vw, 592px"
                className="object-cover"
              />
              <dl className="absolute bottom-5 left-5 w-[300px] max-w-[calc(100%-40px)] rounded-[14px] bg-white px-5 py-4 text-sm shadow-md">
                <p className="text-xs font-semibold text-[#2F4F52]">Observed vs official</p>
                <div className="mt-2 flex justify-between gap-4">
                  <dt className="text-[#2F4F52]">Observed</dt>
                  <dd className="font-semibold text-[#0C2E30]">[from results]</dd>
                </div>
                <div className="mt-1.5 flex justify-between gap-4">
                  <dt className="text-[#2F4F52]">Official</dt>
                  <dd className="font-semibold text-[#0C2E30]">[owner-verified]</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
