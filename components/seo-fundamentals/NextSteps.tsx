import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/home";
import { ArrowRightIcon } from "./icons";
import { CONTAINER, CardLines, CenteredIntro } from "./ui";

const NEXT = [
  {
    tag: "Guides & tools",
    title: "SEO/AEO checklists",
    description: ["Step-by-step checks to pair with", "these templates."],
    image: "/images/fundamentals/next-checklists.webp",
    alt: "Laptop showing charts beside a hand reviewing a clipboard",
    href: "/seo-aeo-checklists",
  },
  {
    tag: "Learn",
    title: "Learning library",
    description: ["Tutorials and worked examples."],
    image: "/images/fundamentals/next-learning-library.webp",
    alt: "Library reading area with armchairs and bookshelves",
    href: "/learning-library",
  },
  {
    tag: "Learn the fundamentals",
    title: "AEO guide",
    description: ["How answer engines choose what", "to quote."],
    image: "/images/fundamentals/next-aeo-guide.webp",
    alt: "Two colleagues discussing a printed report at a table",
    href: "/aeo-guide",
  },
  {
    tag: "Learn the fundamentals",
    title: "GEO guide",
    description: ["Visibility in generative AI search."],
    image: "/images/fundamentals/next-geo-guide.webp",
    alt: "Person studying a world map in a book",
    href: "/geo-guide",
  },
];

/** Section 10 — NEXT STEPS (Where to go from here) */
export default function NextSteps() {
  return (
    <section
      id="next-steps"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <CenteredIntro
          eyebrow="10 · Next steps"
          title="Where to go from here"
          lead="Once the basics make sense, see how answer engines and AI search build on them."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] xl:grid-cols-4">
          {NEXT.map((card, i) => (
            <li key={card.title}>
              <Reveal delay={i * 60} className="h-full">
                <Link
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white transition-colors hover:border-[#00C8B8]"
                >
                  <div className="relative aspect-[293/183] w-full overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(min-width: 1280px) 295px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[12px] font-bold uppercase leading-[16.39px] tracking-[0.1em] text-[#0A6B66]">
                      {card.tag}
                    </p>
                    <h3 className="mt-3 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      {card.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[15px] leading-6 text-[#51696B]">
                      <CardLines lines={card.description} />
                    </p>
                    <span className="mt-5 flex items-center gap-2 text-[16px] font-bold text-[#0A6B66]">
                      Visit
                      <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
