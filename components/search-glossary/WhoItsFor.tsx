import Image from "next/image";
import { Reveal } from "@/components/home";
import {
  ChartLineIcon,
  CodeIcon,
  PencilIcon,
  SchoolIcon,
  ShieldCheckIcon,
  SproutIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CenteredIntro } from "./ui";

const IMG = "/images/search-glossary";

const AUDIENCES: {
  icon: IconComponent;
  title: string;
  image: string;
  alt: string;
}[] = [
  {
    icon: SproutIcon,
    title: "Beginners",
    image: `${IMG}/audience-beginners.webp`,
    alt: "Person working on a laptop at a wooden desk",
  },
  {
    icon: PencilIcon,
    title: "Editors",
    image: `${IMG}/audience-editors.webp`,
    alt: "Two editors standing together in an office doorway",
  },
  {
    icon: ChartLineIcon,
    title: "Analysts",
    image: `${IMG}/audience-analysts.webp`,
    alt: "Analyst holding a notebook in front of a monitor showing bar charts",
  },
  {
    icon: CodeIcon,
    title: "Developers",
    image: `${IMG}/audience-developers.webp`,
    alt: "Developers at desks with code on their monitors",
  },
  {
    icon: SchoolIcon,
    title: "Educators",
    image: `${IMG}/audience-educators.webp`,
    alt: "Teacher helping a group of students at a shared table",
  },
  {
    icon: ShieldCheckIcon,
    title: "Trust reviewers",
    image: `${IMG}/audience-trust-reviewers.webp`,
    alt: "Hand tapping a five-star rating on a tablet",
  },
];

/** Section — WHO IT'S FOR (One shared vocabulary for the whole team) */
export default function WhoItsFor() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <CenteredIntro
          eyebrow="Who it's for"
          title={["One shared vocabulary for the whole", "team"]}
          lead="Useful when writing, reporting, building or reviewing. No sign-in, forms or tracking."
        />

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-[64px] xl:grid-cols-6">
          {AUDIENCES.map(({ icon: Icon, title, image, alt }, i) => (
            <li key={title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                  <div className="relative aspect-square w-full">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1280px) 194px, (min-width: 640px) 33vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="flex items-center gap-2.5 px-5 py-5 text-[17px] font-bold leading-6 text-[#0C2E30] sm:px-6">
                    <Icon className="size-[18px] shrink-0 text-[#0A6B66]" />
                    {title}
                  </h3>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
