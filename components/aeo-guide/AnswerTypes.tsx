import Image from "next/image";
import { Reveal } from "@/components/home";
import {
  ListIcon,
  SparklesIcon,
  TextQuoteIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CardLines, Lines, SplitIntro } from "./ui";

const TYPES: {
  icon: IconComponent;
  title: string;
  body: string[];
  image: string;
  alt: string;
}[] = [
  {
    icon: ListIcon,
    title: "Organic links",
    body: ["A ranked list of pages. You choose where to click."],
    image: "/images/aeo-guide/answers-organic-links.webp",
    alt: "Person browsing a list of search results on a laptop",
  },
  {
    icon: TextQuoteIcon,
    title: "Answer snippets",
    body: ["A short extract from one page, shown above the", "links."],
    image: "/images/aeo-guide/answers-snippets.webp",
    alt: "Person on a sofa reading a highlighted answer on a laptop",
  },
  {
    icon: SparklesIcon,
    title: "AI-generated answers",
    body: ["A new answer written by AI, sometimes with source", "links."],
    image: "/images/aeo-guide/answers-ai-generated.webp",
    alt: "Hands typing a prompt into an AI tool on a laptop",
  },
];

/** Section 02 — TYPES OF ANSWERS (Three ways a question gets answered) */
export default function AnswerTypes() {
  return (
    <section
      id="types-of-answers"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          eyebrow="02 · Types of answers"
          lines={["Three ways a question gets", "answered"]}
          lead={
            <Lines
              lines={[
                "They look similar but work differently, and each provider builds them",
                "its own way.",
              ]}
            />
          }
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-[64px]">
          {TYPES.map(({ icon: Icon, title, body, image, alt }, i) => (
            <li key={title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                  <div className="relative aspect-[398/248] w-full">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 px-6 pb-8 pt-6">
                    <h3 className="flex items-center gap-2.5 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      <Icon className="size-5 shrink-0 text-[#0A6B66]" />
                      {title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-6 text-[#51696B]">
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
