import Image from "next/image";
import { Reveal } from "@/components/home";
import {
  CaptionsIcon,
  ImageIcon,
  MonitorSmartphoneIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CardLines, Lines, SplitIntro } from "./ui";

const PRACTICES: {
  icon: IconComponent;
  title: string;
  body: string[];
  image: string;
  alt: string;
}[] = [
  {
    icon: ImageIcon,
    title: "Alt text",
    body: [
      "Describe what an image shows and why it matters.",
      "Leave it empty for purely decorative images.",
    ],
    image: "/images/fundamentals/accessibility-alt-text.webp",
    alt: "Hands on a laptop keyboard with a web page open",
  },
  {
    icon: CaptionsIcon,
    title: "Captions & text",
    body: [
      "Don't put important information only inside an",
      "image or video.",
    ],
    image: "/images/fundamentals/accessibility-captions.webp",
    alt: "Laptop showing a blog article next to a cup of coffee",
  },
  {
    icon: MonitorSmartphoneIcon,
    title: "Works on every screen",
    body: [
      "Content should reflow on small screens and when",
      "zoomed in.",
    ],
    image: "/images/fundamentals/accessibility-every-screen.webp",
    alt: "Laptop on a desk lit by a lamp, showing code",
  },
];

/** Section 05 — IMAGES & ACCESSIBILITY (Accessible pages are easier to understand) */
export default function Accessibility() {
  return (
    <section
      id="images-accessibility"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          eyebrow="05 · Images & accessibility"
          lines={["Accessible pages are easier", "to understand"]}
          lead={
            <Lines
              lines={[
                "Good accessibility practice also helps search engines understand",
                "your content.",
              ]}
            />
          }
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-[64px]">
          {PRACTICES.map(({ icon: Icon, title, body, image, alt }, i) => (
            <li key={title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                  <div className="relative aspect-[398/298] w-full">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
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
