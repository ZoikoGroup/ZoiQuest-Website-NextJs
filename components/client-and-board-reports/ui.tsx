import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT, H2_FIT_DARK } from "@/components/content-opportunities/ui";
import { ArrowRightIcon } from "@/components/rank-tracking/icons";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

export const IMG = "/images/client-and-board-reports";

export const BG = {
  white: "bg-white",
  tint: "bg-[#F4F8F8]",
  dark: "bg-[#08292E]",
} as const;

export type Bg = keyof typeof BG;

/**
 * Section intro / side paragraph: 20px on 32px, as in the design. From `xl`
 * up the size scales with the viewport so it is exactly 20px at the 1440px
 * design width, which keeps the design's line breaks (see `Lines`) intact.
 */
export const INTRO =
  "text-lg leading-8 sm:text-[20px] sm:leading-[32px] xl:text-[length:min(20px,calc((100vw_-_256px)*0.01689))] xl:leading-[1.6]";

/**
 * Text broken into the design's lines. From `xl` up each line is its own
 * unbroken row; below that the text wraps naturally.
 */
export function Lines({ text }: { text: string | string[] }) {
  if (typeof text === "string") return <>{text}</>;
  return (
    <>
      {text.map((line, i) => (
        <span key={line} className="xl:block xl:whitespace-nowrap">
          {line}
          {i < text.length - 1 && !line.endsWith("-") ? " " : ""}
        </span>
      ))}
    </>
  );
}

/** Standard section shell: background, vertical rhythm and container. */
export function Section({
  bg = "white",
  id,
  className = "",
  children,
}: {
  bg?: Bg;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`w-full scroll-mt-24 py-20 lg:py-[112px] ${BG[bg]} ${className}`}>
      <div className={CONTAINER}>{children}</div>
    </section>
  );
}

/**
 * Section heading. `split` puts the intro in the right column on desktop
 * (the design's default); `center` stacks everything centred.
 */
export function SectionHead({
  eyebrow,
  lines,
  intro,
  layout = "split",
  dark = false,
}: {
  eyebrow: string;
  lines: string[];
  /** A string, or the design's lines as an array. */
  intro?: string | string[];
  layout?: "split" | "center";
  dark?: boolean;
}) {
  const introClass = `${INTRO} ${dark ? "text-[#CFE7E4]" : "text-[#51696B]"}`;

  if (layout === "center") {
    return (
      <Reveal>
        <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-4 text-center">
          <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow>
          <SplitText as="h2" lines={lines} className={dark ? H2_FIT_DARK : H2_FIT} />
          {intro && (
            <p className={`max-w-[760px] xl:max-w-none ${introClass}`}>
              <Lines text={intro} />
            </p>
          )}
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal>
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
        <div className="flex flex-col gap-4">
          <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow>
          <SplitText as="h2" lines={lines} className={dark ? H2_FIT_DARK : H2_FIT} />
        </div>
        {intro && (
          <p className={`lg:pb-2 ${introClass}`}>
            <Lines text={intro} />
          </p>
        )}
      </div>
    </Reveal>
  );
}

/** Small rounded pill used for tags, stages and chips. */
export function Tag({
  children,
  tone = "light",
}: {
  children: React.ReactNode;
  tone?: "light" | "amber";
}) {
  const color =
    tone === "amber"
      ? "border-[#F1DDB4] bg-[#FBEFD5] text-[#5A4210]"
      : "border-[#BFE9E4] bg-[#E3F5F3] text-[#0C3B3E]";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[13px] font-semibold leading-5 ${color}`}
    >
      {children}
    </span>
  );
}

/** Grey bar standing in for a line of text in specimens. */
export function Bar({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`block h-2 rounded-full bg-[#D3E2E1] ${className}`} />;
}

/** Tilted "SPECIMEN" stamp. */
export function Stamp({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block rotate-[3deg] rounded-md border-[1.5px] border-[#0A6B66] px-2 py-0.5 text-[11px] font-bold uppercase leading-4 tracking-[1.6px] text-[#0A6B66] ${className}`}
    >
      Specimen
    </span>
  );
}

/** Soft teal pill marking a figure as illustrative only. */
export function IllustrativePill() {
  return (
    <span className="inline-flex rounded-full border border-[#9EE8E0] bg-[#E3FAF7] px-2.5 py-0.5 text-xs font-semibold leading-5 text-[#3FCFC1]">
      Illustrative
    </span>
  );
}

/** Wide photo with a rounded frame, soft shadow and an optional caption chip. */
export function ImageBanner({
  src,
  alt,
  caption,
  className = "h-[200px] sm:h-[240px] lg:h-[280px]",
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-[24px] shadow-[0_24px_48px_-24px_rgba(8,41,46,0.35)] lg:rounded-[32px] ${className}`}
    >
      <Image src={src} alt={alt} fill sizes="(max-width: 1440px) 100vw, 1240px" className="object-cover" />
      {caption && (
        <p className="absolute bottom-5 left-5 max-w-[calc(100%-40px)] rounded-xl bg-white px-[18px] py-3 text-[13px] font-medium leading-5 text-[#0C2E30] shadow-[0_8px_24px_rgba(8,41,46,0.12)] sm:w-[300px]">
          {caption}
        </p>
      )}
    </div>
  );
}

/** Icon in a soft teal square. */
export function IconTile({
  Icon,
  className = "size-12",
}: {
  Icon: (p: React.SVGProps<SVGSVGElement>) => React.ReactElement;
  className?: string;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xl bg-[#E3F5F3] text-[#0C3B3E] ${className}`}
    >
      <Icon className="size-[22px]" />
    </span>
  );
}

/** Dark-outline pill button for light backgrounds. */
export function OutlineButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 rounded-full border border-[#0C2E30]/80 bg-transparent px-6 py-3.5 text-base font-semibold leading-[25.6px] text-[#0C2E30] transition-colors hover:bg-[#0C2E30]/[0.06]"
    >
      {children}
    </Link>
  );
}

/** Inline text link with a trailing arrow. */
export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-base font-semibold leading-6 text-[#0C3B3E] transition-colors hover:text-[#0A6B66]"
    >
      <span>{children}</span>
      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
