import IconCardGrid from "./IconCardGrid";

const ICON = "/images/challenge-agencies-consultancies/icons/";

/** Section 4 — Consistent framing (The same rigor, set per client) */
export default function ConsistentFraming() {
  return (
    <IconCardGrid
      bg="white"
      eyebrow="Consistent framing"
      title="The same rigor, set per client"
      intro="A repeatable way to frame every engagement — so quality doesn't depend on who ran it."
      items={[
        {
          icon: `${ICON}framing-source.svg`,
          title: "Source",
          text: "Which signals, and their permitted use.",
        },
        {
          icon: `${ICON}framing-market.svg`,
          title: "Market",
          text: "The client's country or region.",
        },
        {
          icon: `${ICON}framing-language.svg`,
          title: "Language",
          text: "Query language, kept separate from market.",
        },
        {
          icon: `${ICON}framing-period.svg`,
          title: "Period",
          text: "The observation window, disclosed.",
        },
        {
          icon: `${ICON}framing-definitions.svg`,
          title: "Definitions",
          text: "Shared, versioned metric definitions.",
        },
        {
          icon: `${ICON}framing-sampling.svg`,
          title: "Sampling",
          text: "How observations were drawn, and limits.",
        },
      ]}
    />
  );
}
