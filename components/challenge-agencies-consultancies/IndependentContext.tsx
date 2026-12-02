import SplitSection from "./SplitSection";

/** Section 2 — Clients, not one blur (Each client is an independent context) */
export default function IndependentContext() {
  return (
    <SplitSection
      bg="white"
      eyebrow="Clients, not one blur"
      title="Each client is an independent context"
      intro="Different markets, sites, audiences and goals. ZoiQuest is designed to treat every engagement as its own context — so research for one client never bleeds into another."
      points={[
        "Market, language, method and scope set per client.",
        "One client's data isn't reused as another's benchmark.",
        "What each client needs to know, framed for them.",
      ]}
      image="/images/challenge-agencies-consultancies/independent-client-context.webp"
      alt="Each client is an independent context"
      imageSide="right"
    />
  );
}
