import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT, H2_FIT_DARK } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow, GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { INTRO, Lines } from "@/components/client-and-board-reports/ui";
import { CheckCheckIcon, type IconComponent } from "./icons";

export const IMG = "/images/prioritize-content";

/** Eyebrow, heading and intro stacked on the left, as in the design. */
export function StackHead({
  eyebrow,
  lines,
  intro,
  dark = false,
}: {
  eyebrow: string;
  lines: string[];
  intro?: string[];
  dark?: boolean;
}) {
  return (
    <Reveal>
      <div className="flex flex-col items-start gap-4">
        <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow>
        <SplitText as="h2" lines={lines} className={dark ? H2_FIT_DARK : H2_FIT} />
        {intro && (
          <p className={`max-w-[800px] xl:max-w-none ${INTRO} ${dark ? "text-[#CFE7E4]" : "text-[#51696B]"}`}>
            <Lines text={intro} />
          </p>
        )}
      </div>
    </Reveal>
  );
}

/** Double-tick list used beside the split features. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-[#2B4A4D]">
          <CheckCheckIcon className="mt-[3px] size-[18px] shrink-0 text-[#00C8B8]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Text column beside a 592×444 photo (or a custom `visual`);
 * `imageFirst` puts the photo on the left.
 */
export function SplitFeature({
  eyebrow,
  lines,
  intro,
  points,
  image,
  alt = "",
  visual,
  imageFirst = false,
}: {
  eyebrow: string;
  lines: string[];
  intro: string[];
  points: string[];
  image?: string;
  alt?: string;
  visual?: React.ReactNode;
  imageFirst?: boolean;
}) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
      <Reveal className={imageFirst ? "lg:order-2" : ""}>
        <div className="flex flex-col items-start gap-4">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SplitText as="h2" lines={lines} className={H2_FIT} />
          <p className={`text-[#51696B] ${INTRO}`}>
            <Lines text={intro} />
          </p>
          <div className="pt-6">
            <CheckList items={points} />
          </div>
        </div>
      </Reveal>
      <Reveal delay={120} className={imageFirst ? "lg:order-1" : ""}>
        {visual ?? (
          <div className="relative aspect-[592/444] w-full overflow-hidden rounded-[20px]">
            {image && (
              <Image src={image} alt={alt} fill sizes="(max-width: 1024px) 100vw, 592px" className="object-cover" />
            )}
          </div>
        )}
      </Reveal>
    </div>
  );
}

/** Full-width photo band under a dark tint, with a heading and short paragraph. */
export function PhotoBanner({
  image,
  eyebrow,
  lines,
  text,
  minHeight = "min-h-[489px]",
}: {
  image: string;
  eyebrow: string;
  lines: string[];
  text: string[];
  minHeight?: string;
}) {
  return (
    <section className="relative w-full overflow-hidden bg-[#08292E]">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-[#0B3438]/75" />
      <div className={`relative ${CONTAINER} flex ${minHeight} items-center py-20`}>
        <Reveal>
          <div className="flex flex-col items-start gap-4">
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            <SplitText as="h2" lines={lines} className={H2_FIT_DARK} />
            <p className="max-w-[640px] text-[17px] leading-7 text-[#DCEDEB] xl:max-w-none">
              <Lines text={text} />
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Closing CTA: centred copy on a teal panel over a faint photo. */
export function PhotoCta({
  image,
  eyebrow = "Next step",
  lines,
  text,
  secondary,
}: {
  image: string;
  eyebrow?: string;
  lines: string[];
  text: string[];
  secondary: { href: string; label: string };
}) {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div className="relative mx-auto flex min-h-[485px] max-w-[1416px] items-center justify-center overflow-hidden rounded-[40px] bg-[#0A4A4E] lg:rounded-[64px]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 1440px) 100vw, 1416px"
          className="object-cover opacity-[0.18]"
        />
        <Reveal className="relative z-10 w-full px-5 py-16 sm:px-10">
          <div className="flex flex-col items-center gap-4 text-center">
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            <SplitText as="h2" lines={lines} className={H2_FIT_DARK} />
            <p className={`max-w-[640px] text-[#E3F1EF] xl:max-w-none ${INTRO}`}>
              <Lines text={text} />
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 whitespace-nowrap pt-1">
              <PrimaryButton href="/#book-demo">Book a Demo</PrimaryButton>
              <GhostButton href={secondary.href}>{secondary.label}</GhostButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** White card with an inline icon, a title and one line of text. */
export function InfoCard({ Icon, title, text }: { Icon: IconComponent; title: string; text: string }) {
  return (
    <div className="flex h-full flex-col gap-2 rounded-xl border border-[#DCE8E8] bg-white px-5 py-[18px]">
      <div className="flex items-center gap-2.5">
        <Icon className="size-5 shrink-0 text-[#0C3B3E]" />
        <h3 className="text-[15px] font-semibold leading-6 text-[#0C2E30]">{title}</h3>
      </div>
      <p className="text-sm leading-[22px] text-[#51696B]">{text}</p>
    </div>
  );
}

export function InfoCardGrid({
  items,
}: {
  items: { Icon: IconComponent; title: string; text: string }[];
}) {
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
      {items.map((it, i) => (
        <Reveal key={it.title} delay={(i % 3) * 80} className="h-full">
          <InfoCard {...it} />
        </Reveal>
      ))}
    </div>
  );
}

/** Photo card with an icon badge over the photo's lower-left corner. */
export function ImageCardGrid({
  items,
}: {
  items: { Icon: IconComponent; title: string; text: string; image: string; alt: string }[];
}) {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
      {items.map((it, i) => (
        <Reveal key={it.title} delay={i * 80} className="h-full">
          <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#DCE8E8] bg-white">
            <div className="relative aspect-[292/201] w-full">
              <Image src={it.image} alt={it.alt} fill sizes="(max-width: 640px) 100vw, 292px" className="object-cover" />
              <span className="absolute bottom-3.5 left-3.5 flex size-11 items-center justify-center rounded-xl bg-white text-[#0C3B3E] shadow-[0_6px_16px_rgba(8,41,46,0.12)]">
                <it.Icon className="size-5" />
              </span>
            </div>
            <div className="flex flex-col gap-3 px-[22px] pb-12 pt-7">
              <h3 className="text-lg font-bold leading-7 text-[#0C2E30]">{it.title}</h3>
              <p className="text-[15px] leading-6 text-[#51696B]">{it.text}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/** Row of dark step cards joined by short connector lines. */
export function StepRow({
  steps,
  cols,
}: {
  steps: { Icon: IconComponent; mark: string; title: string; text: string }[];
  cols: "4" | "5";
}) {
  const grid = cols === "5" ? "lg:grid-cols-5" : "lg:grid-cols-4";
  return (
    <div className={`mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 ${grid}`}>
      {steps.map((s, i) => (
        <Reveal key={s.title} delay={i * 80} className="relative h-full">
          <div className="flex h-full min-h-[190px] flex-col rounded-[20px] border border-white/12 bg-white/[0.06] p-[22px]">
            <div className="flex items-start justify-between">
              <span className="flex size-[42px] items-center justify-center rounded-[10px] bg-[#0E5A57] text-[#2FE0CF]">
                <s.Icon className="size-5" />
              </span>
              <span className="text-[13px] font-semibold leading-5 text-white/50">{s.mark}</span>
            </div>
            <h3 className="mt-5 text-base font-bold leading-6 text-white">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-[22px] text-[#B9D3D0]">{s.text}</p>
          </div>
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute -right-4 top-1/2 hidden h-px w-4 bg-white/20 lg:block"
            />
          )}
        </Reveal>
      ))}
    </div>
  );
}
