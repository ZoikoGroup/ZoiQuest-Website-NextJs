import { Reveal, SplitText } from "@/components/home";
import {
  CheckIcon,
  Heading1Icon,
  InfoIcon,
  LinkIcon,
  ListTreeIcon,
  XIcon,
  type IconComponent,
} from "./icons";
import { BODY, CONTAINER, CardLines, Eyebrow, H2, Lines } from "./ui";

const PRACTICES: { icon: IconComponent; text: string }[] = [
  { icon: Heading1Icon, text: "One clear main heading per page" },
  { icon: ListTreeIcon, text: "Headings in a logical order" },
  { icon: LinkIcon, text: 'Link text that makes sense on its own, not "click here"' },
];

const EXAMPLES = [
  {
    clear: true,
    url: "example.com › guides › trail-shoes",
    title: "How to choose trail running shoes for wet ground",
    snippet: "Grip, waterproofing and fit compared, with a checklist to take to the store.",
  },
  {
    clear: false,
    url: "example.com › page-2",
    title: "Home | Products | Shoes | Welcome",
    snippet: "Welcome to our website. Click here to learn more about our great products.",
  },
];

/** Section 04 — TITLES, HEADINGS & LINKS (Say clearly what the page is about) */
export default function TitlesHeadings() {
  return (
    <section
      id="titles-headings-links"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[518px_1fr] xl:gap-16`}
      >
        <div>
          <Reveal>
            <Eyebrow>04 · Titles, headings & links</Eyebrow>
            <SplitText
              as="h2"
              lines={["Say clearly what the", "page is about"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "A descriptive title, one main heading, a logical heading order and",
                  "link text that says where it goes. These help people and search",
                  "engines alike.",
                ]}
              />
            </p>
          </Reveal>

          <Reveal delay={80}>
            <ul className="mt-6 space-y-3">
              {PRACTICES.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-3 text-[15px] leading-6 text-[#0C2E30]"
                >
                  <Icon className="size-[18px] shrink-0 text-[#0A6B66]" />
                  {text}
                </li>
              ))}
            </ul>

            <p className="mt-7 flex items-start gap-3 rounded-[14px] bg-[#FFF3D6] px-4 py-4 text-[14px] leading-[22px] text-[#6B4E0E]">
              <InfoIcon className="mt-0.5 size-[18px] shrink-0 text-[#8A6512]" />
              <span>
                <CardLines
                  lines={[
                    "Search engines may rewrite your title or snippet. A good one still",
                    "helps people decide to click.",
                  ]}
                />
              </span>
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div>
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#51696B]">
                Search result examples
              </p>
              <span className="rounded-full bg-[#FBE4DA] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.04em] text-[#B5502A]">
                Synthetic
              </span>
            </div>

            <div className="mt-3 space-y-3">
              {EXAMPLES.map((ex) => (
                <figure
                  key={ex.title}
                  className={`rounded-[16px] border bg-white px-5 py-5 sm:px-6 ${
                    ex.clear ? "border-[#BFE3DF]" : "border-[#F2CDBE]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="truncate text-[13px] text-[#51696B]">{ex.url}</p>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-bold ${
                        ex.clear
                          ? "bg-[#E1F3F1] text-[#0A6B66]"
                          : "bg-[#FBE4DA] text-[#B5502A]"
                      }`}
                    >
                      {ex.clear ? (
                        <CheckIcon className="size-3.5" />
                      ) : (
                        <XIcon className="size-3.5" />
                      )}
                      {ex.clear ? "Clear" : "Vague"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[18px] font-bold leading-[26px] text-[#0F5257] sm:text-[19px]">
                    {ex.title}
                  </p>
                  <figcaption className="mt-1.5 text-[14px] leading-[22px] text-[#51696B]">
                    {ex.snippet}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
