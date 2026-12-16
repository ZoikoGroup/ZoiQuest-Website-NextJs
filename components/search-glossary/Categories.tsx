"use client";

import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CATEGORIES, matchesFilter, termId, type Category, type Term } from "./data";
import { useGlossaryFilter } from "./GlossaryFilter";
import { InfoIcon, LinkIcon, XIcon } from "./icons";
import { BODY, CONTAINER, H2, TERMS_ANCHOR } from "./ui";

/** Sections — the six glossary categories, filtered by search and letter. */
export default function Categories() {
  const { query, letter, matchCount, isFiltering, clear } = useGlossaryFilter();

  const visible = CATEGORIES.map((c, i) => ({
    category: c,
    number: i + 1,
    terms: c.terms.filter((t) => matchesFilter(t, query, letter)),
  })).filter((c) => c.terms.length > 0);

  return (
    <div id={TERMS_ANCHOR} className="scroll-mt-24">
      {isFiltering && (
        <FilterBar
          query={query.trim()}
          letter={letter}
          count={matchCount}
          onClear={clear}
        />
      )}

      {visible.length === 0 ? (
        <section className="w-full bg-white py-20 lg:py-[114px]">
          <div className={`${CONTAINER} text-center`}>
            <p className="text-[19px] font-bold text-[#0C2E30]">No terms match.</p>
            <p className={`mt-2 ${BODY}`}>
              Try a shorter word, or{" "}
              <button
                type="button"
                onClick={clear}
                className="cursor-pointer font-bold text-[#0A6B66] underline underline-offset-4"
              >
                show all terms
              </button>
              .
            </p>
          </div>
        </section>
      ) : (
        visible.map(({ category, number, terms }, i) => (
          <CategorySection
            key={category.id}
            category={category}
            number={number}
            terms={terms}
            tinted={i % 2 === 1}
            filtered={isFiltering}
          />
        ))
      )}
    </div>
  );
}

function FilterBar({
  query,
  letter,
  count,
  onClear,
}: {
  query: string;
  letter: string | null;
  count: number;
  onClear: () => void;
}) {
  return (
    <div className="w-full border-y border-[#E3ECEC] bg-[#F4FBFA]">
      <div
        className={`${CONTAINER} flex flex-wrap items-center justify-between gap-3 py-4`}
      >
        <p className="text-[15px] leading-6 text-[#51696B]" aria-live="polite">
          Showing <strong className="text-[#0C2E30]">{count}</strong>{" "}
          {count === 1 ? "term" : "terms"}
          {letter && (
            <>
              {" "}starting with <strong className="text-[#0C2E30]">{letter}</strong>
            </>
          )}
          {query && (
            <>
              {" "}matching{" "}
              <strong className="text-[#0C2E30]">&ldquo;{query}&rdquo;</strong>
            </>
          )}
          .
        </p>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#C9D9D9] px-4 text-[14px] font-bold text-[#0C2E30] transition-colors hover:border-[#00C8B8]"
        >
          <XIcon className="size-3.5" />
          Show all terms
        </button>
      </div>
    </div>
  );
}

function CategorySection({
  category,
  number,
  terms,
  tinted,
  filtered,
}: {
  category: Category;
  number: number;
  terms: Term[];
  tinted: boolean;
  filtered: boolean;
}) {
  const { id, title, lead, icon: Icon, image, alt, compact } = category;
  const half = Math.ceil(terms.length / 2);
  const columns = [terms.slice(0, half), terms.slice(half)];
  const total = category.terms.length;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`w-full scroll-mt-24 py-20 lg:py-[114px] ${
        tinted ? "bg-[#F4F8F8]" : "bg-white"
      }`}
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_526px] lg:gap-12">
            <div>
              <p className="flex items-center gap-2 text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                <Icon className="size-4 shrink-0" />/ Category {number} of{" "}
                {CATEGORIES.length}
              </p>
              <SplitText
                as="h2"
                text={title}
                className={`mt-[15px] ${H2}`}
              />
              <p className={`mt-4 max-w-[650px] ${BODY}`}>
                {lead}{" "}
                <strong className="font-bold text-[#0C2E30]">
                  {filtered
                    ? `${terms.length} of ${total} terms.`
                    : `${total} terms.`}
                </strong>
              </p>
            </div>
            <div className="relative aspect-[526/226] w-full overflow-hidden rounded-[20px]">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 526px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-12 rounded-[22px] border border-[#E3ECEC] bg-white px-6 py-2 sm:px-8 lg:mt-[64px] lg:py-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-12">
            {columns.map((col, c) => (
              <dl key={c} className={c === 1 && col.length === 0 ? "hidden" : ""}>
                {col.map((t, r) => (
                  <TermRow
                    key={t.term}
                    term={t}
                    compact={compact}
                    // Last row of each column has no divider (on mobile only
                    // the very last row of the card).
                    divider={
                      r < col.length - 1
                        ? "always"
                        : c === 0 && columns[1].length > 0
                          ? "mobile"
                          : "none"
                    }
                  />
                ))}
              </dl>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TermRow({
  term,
  compact,
  divider,
}: {
  term: Term;
  compact?: boolean;
  divider: "always" | "mobile" | "none";
}) {
  const anchor = termId(term.term);
  const border =
    divider === "always"
      ? "border-b border-[#E3ECEC]"
      : divider === "mobile"
        ? "border-b border-[#E3ECEC] lg:border-b-0"
        : "";

  return (
    <div
      id={anchor}
      className={`group grid scroll-mt-28 grid-cols-1 gap-2 py-6 target:bg-[#F0FAF8] sm:gap-6 ${
        compact
          ? "sm:grid-cols-[64px_minmax(0,1fr)]"
          : "sm:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)]"
      } ${border}`}
    >
      <dt className="flex items-start gap-2 text-[17px] font-bold leading-6 text-[#0C2E30]">
        <a href={`#${anchor}`} className="hover:text-[#0A6B66]">
          {term.term}
        </a>
        <a
          href={`#${anchor}`}
          aria-label={`Link to ${term.term}`}
          className="mt-1 text-[#0A6B66] opacity-0 transition-opacity focus:opacity-100 group-hover:opacity-100"
        >
          <LinkIcon className="size-3.5" />
        </a>
      </dt>
      <dd>
        <p className="text-[15px] leading-6 text-[#0C2E30]">{term.definition}</p>
        <p className="mt-1.5 flex gap-2 text-[14px] leading-[21px] text-[#9A3B0C]">
          <InfoIcon className="mt-[3px] size-3.5 shrink-0" />
          <span>
            <span className="sr-only">Note: </span>
            {term.note}
          </span>
        </p>
      </dd>
    </div>
  );
}
