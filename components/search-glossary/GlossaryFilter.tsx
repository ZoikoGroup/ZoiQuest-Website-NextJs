"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CATEGORIES, matchesFilter } from "./data";
import { TERMS_ANCHOR } from "./ui";

type GlossaryFilterState = {
  query: string;
  setQuery: (q: string) => void;
  letter: string | null;
  setLetter: (l: string | null) => void;
  /** Number of terms that pass the current filters. */
  matchCount: number;
  isFiltering: boolean;
  clear: () => void;
};

const Ctx = createContext<GlossaryFilterState | null>(null);

/**
 * Holds the glossary search text and A–Z letter so the hero search box, the
 * browse bar and the category tables stay in sync. Filtering happens entirely
 * in the browser: nothing typed is stored or sent.
 */
export function GlossaryFilterProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState<string | null>(null);

  const value = useMemo<GlossaryFilterState>(() => {
    const matchCount = CATEGORIES.reduce(
      (n, c) => n + c.terms.filter((t) => matchesFilter(t, query, letter)).length,
      0,
    );
    return {
      query,
      setQuery,
      letter,
      setLetter,
      matchCount,
      isFiltering: query.trim() !== "" || letter !== null,
      clear: () => {
        setQuery("");
        setLetter(null);
      },
    };
  }, [query, letter]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useGlossaryFilter() {
  const ctx = useContext(Ctx);
  if (!ctx) {
    throw new Error("useGlossaryFilter must be used inside GlossaryFilterProvider");
  }
  return ctx;
}

export function scrollToTerms() {
  document
    .getElementById(TERMS_ANCHOR)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}
