import Image from "next/image";
import { Reveal } from "@/components/home";
import {
  CodeIcon,
  LightbulbIcon,
  NewspaperIcon,
  SchoolIcon,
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
    title: "New readers",
    body: ["Every term explained."],
    image: "/images/geo-guide/audience-new-readers.webp",
    alt: "Reader looking at a book between library shelves",
  },
  {
    icon: SchoolIcon,
    title: "Educators",
    body: ["Clear models you can", "teach."],
    image: "/images/geo-guide/audience-educators.webp",
    alt: "Teacher helping smiling students around a table",
  },
  {
    icon: NewspaperIcon,
    title: "Publishers",
    body: ["What you control, and what", "you don’t."],
    image: "/images/geo-guide/audience-publishers.webp",
    alt: "Publisher reading a notebook at a desk beside a laptop",
  },
  {
    icon: LightbulbIcon,
    title: "Content strategists",
    body: ["Sources AI systems can", "use well."],
    image: "/images/geo-guide/audience-content-strategists.webp",
    alt: "Strategist in a suit reading notes at a desk",
  },
  {
    icon: CodeIcon,
    title: "Technical practitioners",
    body: ["Access, crawlers and", "measurement."],
    image: "/images/geo-guide/audience-technical-practitioners.webp",
    alt: "Three technical staff standing together in a server room",
  },
];

/** Section — WHO IT'S FOR (For anyone publishing in an AI-shaped web) */
export default function WhoItsFor() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <CenteredIntro
          eyebrow="Who it's for"
          title={["For anyone publishing in an AI-shaped", "web"]}
          lead="Plain language, honest limits and links to the original sources."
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
                    <h3 className="flex items-start gap-2.5 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      <Icon className="mt-[3px] size-5 shrink-0 text-[#0A6B66]" />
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
