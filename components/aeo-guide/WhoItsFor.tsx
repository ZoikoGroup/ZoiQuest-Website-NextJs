import Image from "next/image";
import { Reveal } from "@/components/home";
import {
  BriefcaseIcon,
  CodeIcon,
  NewspaperIcon,
  PencilIcon,
  SproutIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CardLines, CenteredIntro } from "./ui";

const AUDIENCES: {
  icon: IconComponent;
  title: string;
  body: string[];
  image: string;
  alt: string;
}[] = [
  {
    icon: SproutIcon,
    title: "Beginners",
    body: ["Every term explained."],
    image: "/images/aeo-guide/audience-beginners.webp",
    alt: "Person working on a laptop at a wooden desk",
  },
  {
    icon: NewspaperIcon,
    title: "Publishers",
    body: ["How your pages may be", "used in answers."],
    image: "/images/aeo-guide/audience-publishers.webp",
    alt: "Publisher reviewing printed drafts next to a content calendar",
  },
  {
    icon: PencilIcon,
    title: "Editorial teams",
    body: ["Write answers people can", "check."],
    image: "/images/aeo-guide/audience-editorial-teams.webp",
    alt: "Two colleagues standing in a bright office",
  },
  {
    icon: CodeIcon,
    title: "Developers",
    body: ["Technical eligibility,", "without myths."],
    image: "/images/aeo-guide/audience-developers.webp",
    alt: "Two developers at desks with code on their monitors",
  },
  {
    icon: BriefcaseIcon,
    title: "Decision makers",
    body: ["What AEO can and can't", "deliver."],
    image: "/images/aeo-guide/audience-decision-makers.webp",
    alt: "Two business leaders in suits",
  },
];

/** Section — WHO IT'S FOR (For anyone whose content answers questions) */
export default function WhoItsFor() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <CenteredIntro
          eyebrow="Who it's for"
          title={["For anyone whose content answers", "questions"]}
          lead="No tools to install and nothing to sign up for."
        />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3 xl:grid-cols-5">
          {AUDIENCES.map(({ icon: Icon, title, body, image, alt }, i) => (
            <li key={title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                  <div className="relative aspect-[234/175] w-full">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1280px) 234px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 p-6">
                    <h3 className="flex items-center gap-2.5 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      <Icon className="size-5 shrink-0 text-[#0A6B66]" />
                      {title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-6 text-[#51696B]">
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
