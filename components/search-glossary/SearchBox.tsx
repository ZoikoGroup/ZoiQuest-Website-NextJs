"use client";

import { ArrowDownIcon, SearchIcon, XIcon } from "./icons";
import { scrollToTerms, useGlossaryFilter } from "./GlossaryFilter";

/** Hero search: filters the glossary in the browser as you type. */
export default function SearchBox() {
  const { query, setQuery, matchCount } = useGlossaryFilter();
  const hasQuery = query.trim() !== "";

  return (
    <form
      role="search"
      className="w-full max-w-[620px]"
      onSubmit={(e) => {
        e.preventDefault();
        scrollToTerms();
      }}
    >
      <label
        htmlFor="glossary-search"
        className="text-[15px] font-bold leading-5 text-white"
      >
        Search glossary terms
      </label>
      <div className="relative mt-3">
        <SearchIcon className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-white/70" />
        <input
          id="glossary-search"
          type="search"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. citation, RAG, noindex"
          aria-describedby="glossary-search-status"
          className="h-[58px] w-full rounded-[14px] border border-white/20 bg-white/[0.08] pl-[52px] pr-12 text-[16px] text-white outline-none transition-colors placeholder:text-white/50 focus:border-[#00C8B8] focus:bg-white/[0.12] [&::-webkit-search-cancel-button]:hidden"
        />
        {hasQuery && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <XIcon className="size-4" />
          </button>
        )}
      </div>

      <p
        id="glossary-search-status"
        aria-live="polite"
        className="mt-3 min-h-6 text-[14px] leading-6 text-white/75"
      >
        {hasQuery && (
          <>
            {matchCount === 0
              ? "No terms match. Try a shorter word."
              : `${matchCount} matching ${matchCount === 1 ? "term" : "terms"}.`}{" "}
            {matchCount > 0 && (
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-1 font-bold text-[#5BE3D6] underline-offset-4 hover:underline"
              >
                Show results
                <ArrowDownIcon className="size-3.5" />
              </button>
            )}
          </>
        )}
      </p>
    </form>
  );
}
