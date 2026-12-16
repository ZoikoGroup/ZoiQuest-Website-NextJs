import type { IconComponent } from "./icons";
import {
  ChartColumnIcon,
  CpuIcon,
  MessageSquareTextIcon,
  SearchIcon,
  ShieldCheckIcon,
  TagsIcon,
} from "./icons";

export type Term = {
  term: string;
  definition: string;
  /** What the term is often confused with, or a caveat. */
  note: string;
};

export type Category = {
  id: string;
  title: string;
  lead: string;
  icon: IconComponent;
  image: string;
  alt: string;
  /** Short terms (acronyms) use a narrower term column. */
  compact?: boolean;
  terms: Term[];
};

const IMG = "/images/search-glossary";

export const CATEGORIES: Category[] = [
  {
    id: "search-fundamentals",
    title: "Search fundamentals",
    lead: "How search engines find, store and show pages.",
    icon: SearchIcon,
    image: `${IMG}/category-search-fundamentals.webp`,
    alt: "Laptop keyboard beside sticky notes reading search engine optimization",
    terms: [
      {
        term: "Crawling",
        definition:
          "Automated retrieval of accessible URLs for discovery or processing.",
        note: "Not indexing; fetching offers no inclusion assurance.",
      },
      {
        term: "Indexing",
        definition:
          "Adding eligible content to a search system's searchable collection.",
        note: "Not a ranking promise; coverage varies.",
      },
      {
        term: "Ranking",
        definition:
          "Ordering or selecting results for a particular retrieval context.",
        note: "Not a universal score or guaranteed position.",
      },
      {
        term: "Canonical URL",
        definition:
          "URL identified as the preferred representative of substantially similar pages.",
        note: "Signal rather than an absolute redirect command.",
      },
      {
        term: "robots.txt",
        definition:
          "File expressing crawler access rules, depending on crawler support.",
        note: "Not an authentication method or guaranteed noindex.",
      },
      {
        term: "noindex",
        definition:
          "Directive asking supported indexing systems not to index a page.",
        note: "Requires appropriate crawl/access conditions.",
      },
      {
        term: "Sitemap",
        definition: "Listing of discoverable URLs for crawlers.",
        note: "Submission does not ensure crawling or indexing.",
      },
      {
        term: "Structured data",
        definition:
          "Machine-readable statements about visible content using supported vocabularies.",
        note: "Not guaranteed rich results or special AI placement.",
      },
      {
        term: "Rich result",
        definition:
          "Enhanced search appearance for eligible supported content.",
        note: "Appearance is not guaranteed by markup alone.",
      },
      {
        term: "Search snippet",
        definition:
          "Short excerpt or description shown with a search result.",
        note: "Different from a citation in a generated answer.",
      },
      {
        term: "Semantic HTML",
        definition:
          "HTML elements communicating document meaning and structure.",
        note: "Not identical to semantic vector search.",
      },
    ],
  },
  {
    id: "ai-systems",
    title: "AI systems",
    lead: "The building blocks behind AI answers.",
    icon: CpuIcon,
    image: `${IMG}/category-ai-systems.webp`,
    alt: "Presenter beside an AI assistant screen talking with two colleagues",
    terms: [
      {
        term: "Large language model (LLM)",
        definition:
          "Language-generating or interpreting model trained on large-scale data.",
        note: "May respond without any live web retrieval.",
      },
      {
        term: "Generative AI",
        definition:
          "Systems that produce text or other content from learned patterns and inputs.",
        note: "Generation is not equivalent to verified truth.",
      },
      {
        term: "Prompt",
        definition: "Instructions or inputs provided to an AI system.",
        note: "A prompt is not an authoritative policy or fact.",
      },
      {
        term: "Context window",
        definition:
          "Amount of input/output context a model can process in one interaction.",
        note: "Not proof of long-term memory or full source coverage.",
      },
      {
        term: "Retrieval",
        definition:
          "Obtaining documents or records relevant to an information need.",
        note: "Not equivalent to model training or accuracy.",
      },
      {
        term: "RAG",
        definition:
          "Retrieval-augmented generation: retrieved context informs generated output.",
        note: "Not fine-tuning or automatic fact verification.",
      },
      {
        term: "Grounding",
        definition:
          "Linking a generated output to supplied evidence or context.",
        note: "Evidence can be outdated, incomplete or misread.",
      },
      {
        term: "Embedding",
        definition:
          "Numeric representation of information for similarity-based tasks.",
        note: "Similarity does not establish truth or ownership.",
      },
      {
        term: "Vector search",
        definition:
          "Retrieval using distance/similarity between vector representations.",
        note: "Not a universal semantic correctness guarantee.",
      },
      {
        term: "Semantic search",
        definition:
          "Retrieval that attempts to match meaning, not only text tokens.",
        note: "Varies by implementation; relevance is approximate.",
      },
      {
        term: "Fine-tuning",
        definition: "Further training a model on selected data or examples.",
        note: "Distinct from response-time retrieval.",
      },
      {
        term: "Hallucination",
        definition: "Generated content that is unsupported or false in context.",
        note: "Not a label for any merely disputed viewpoint.",
      },
      {
        term: "Prompt injection",
        definition:
          "Adversarial instructions embedded in lower-trust input to redirect behavior.",
        note: "Retrieved page text is not trusted operating authority.",
      },
    ],
  },
  {
    id: "answer-experiences",
    title: "Answer experiences",
    lead: "Named products and general answer formats. Provider names refer to that provider only.",
    icon: MessageSquareTextIcon,
    image: `${IMG}/category-answer-experiences.webp`,
    alt: "Smiling professional explaining something to a colleague",
    terms: [
      {
        term: "AI-generated answer",
        definition: "System-produced response that may synthesize information.",
        note: "May omit sources, and sources may be inaccurate.",
      },
      {
        term: "AI Overview",
        definition: "A specifically named Google Search AI feature.",
        note: "Not a generic name for every AI answer.",
      },
      {
        term: "AI Mode",
        definition: "A specifically named Google Search experience.",
        note: "Feature scope and availability may change.",
      },
      {
        term: "ChatGPT Search",
        definition:
          "Search-enabled experience in ChatGPT, subject to product availability.",
        note: "Not the same as GPT model training.",
      },
      {
        term: "Copilot",
        definition: "Microsoft brand used across several AI experiences.",
        note: "Specify the particular surface being discussed.",
      },
      {
        term: "Search grounding",
        definition:
          "Using search or retrieved material as context for an answer.",
        note: "Retrieved material may not be cited or complete.",
      },
      {
        term: "Source attribution",
        definition:
          "Identification of sources relevant to a statement or output.",
        note: "A source mention is not validation or permission to reuse.",
      },
    ],
  },
  {
    id: "measurement",
    title: "Measurement",
    lead: "What you can count, and what each count really means.",
    icon: ChartColumnIcon,
    image: `${IMG}/category-measurement.webp`,
    alt: "Three colleagues smiling while reviewing work on a laptop",
    terms: [
      {
        term: "Brand mention",
        definition: "Occurrence of a name in observed content.",
        note: "Not a linked citation or unique person reached.",
      },
      {
        term: "Citation",
        definition: "Source reference associated with presented information.",
        note: "Not automatically an endorsement, click or referral.",
      },
      {
        term: "Referral",
        definition:
          "Traffic arriving via an identifiable referring link/channel.",
        note: "Requires actual observed navigation evidence.",
      },
      {
        term: "Impression",
        definition:
          "Platform-defined instance in which content/result was exposed.",
        note: "Definition and reporting scope depend on provider.",
      },
      {
        term: "CTR",
        definition: "Click-through rate: clicks divided by defined impressions.",
        note: "Only comparable with compatible numerator/denominator.",
      },
      {
        term: "Attribution",
        definition: "Method for assigning credit for an observed outcome.",
        note: "Not automatically causal proof of an AI citation.",
      },
      {
        term: "Citation share",
        definition:
          "A provider-defined relative share of citations in scoped reports.",
        note: "Not a universal search rank or site authority.",
      },
      {
        term: "Coverage",
        definition: "The subset of sources, prompts, locales or surfaces observed.",
        note: "Incomplete observation must not display as zero presence.",
      },
    ],
  },
  {
    id: "trust-and-governance",
    title: "Trust and governance",
    lead: "Where information comes from, and who may use it.",
    icon: ShieldCheckIcon,
    image: `${IMG}/category-trust-governance.webp`,
    alt: "Two colleagues in a meeting, one smiling while taking notes",
    terms: [
      {
        term: "Provenance",
        definition:
          "Documented origin, processing and lineage of information.",
        note: "Does not independently establish legal permission.",
      },
      {
        term: "Licensing",
        definition:
          "Permissions and restrictions governing a protected work or dataset.",
        note: "Not identical to personal-data consent or ownership.",
      },
      {
        term: "Personal data",
        definition:
          "Information relating to an identifiable individual under applicable law.",
        note: "Jurisdiction-specific definition; requires legal confirmation.",
      },
      {
        term: "Verification",
        definition:
          "Process of checking a claim against specified evidence and method.",
        note: "Not inherent in an AI citation.",
      },
      {
        term: "Uncertainty",
        definition:
          "Known limits, variance or incompleteness in a claim or estimate.",
        note: "Do not present unknown as a zero value.",
      },
    ],
  },
  {
    id: "practitioner-terminology",
    title: "Practitioner terminology",
    lead: "Industry labels, not official programs.",
    icon: TagsIcon,
    image: `${IMG}/category-practitioner-terminology.webp`,
    alt: "Team of four colleagues talking in a bright office",
    compact: true,
    terms: [
      {
        term: "SEO",
        definition:
          "Search engine optimization: improving useful, accessible web discovery.",
        note: "Does not guarantee indexing, rank or revenue.",
      },
      {
        term: "AEO",
        definition:
          "Answer engine optimization: practitioner label for answer-oriented discoverability.",
        note: "Not a universal official engine certification.",
      },
      {
        term: "GEO",
        definition:
          "Generative engine optimization: research/practitioner label for generative discovery.",
        note: "Not geographic SEO, a provider rank or guaranteed citation.",
      },
    ],
  },
];

/** Stable anchor id for a term, e.g. "robots.txt" → "robots-txt". */
export function termId(term: string) {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Letter a term is filed under in the A–Z index. */
export function termLetter(term: string) {
  return term.charAt(0).toUpperCase();
}

export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/** Letters that have at least one term. */
export const LETTERS_IN_USE = new Set(
  CATEGORIES.flatMap((c) => c.terms.map((t) => termLetter(t.term))),
);

export function matchesFilter(t: Term, query: string, letter: string | null) {
  if (letter && termLetter(t.term) !== letter) return false;
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    t.term.toLowerCase().includes(q) ||
    t.definition.toLowerCase().includes(q) ||
    t.note.toLowerCase().includes(q)
  );
}
