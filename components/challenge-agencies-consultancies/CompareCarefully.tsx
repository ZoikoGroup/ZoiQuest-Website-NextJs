import SplitSection from "./SplitSection";

/** Section 6 — Compare carefully (Don't flatten clients into a leaderboard) */
export default function CompareCarefully() {
  return (
    <SplitSection
      bg="white"
      eyebrow="Compare carefully"
      lines={["Don't flatten clients into a", "leaderboard"]}
      intro="Clients live in different markets, with different scopes and methods. Ranking them against each other on raw numbers is misleading — so ZoiQuest flags incompatible cohorts instead of implying a league table."
      points={[
        "No raw cross-client rankings by default.",
        '"Not comparable" when cohorts or methods differ.',
        "Patterns shared responsibly, never client data.",
      ]}
      image="/images/challenge-agencies-consultancies/avoid-cross-client-rankings.webp"
      alt="Avoid incompatible cross-client rankings"
      imageSide="right"
    />
  );
}
