import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 2 — The challenge (the urge to add it all into one number) */
export default function Challenge() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="The challenge"
      lines={["The urge to add it all into", "one number"]}
      intro="Leadership wants a single view of discovery. But organic rankings, AI mentions, free listings and paid impressions are different units, from different sources, with different rights — adding them up produces a number that means nothing."
      points={[
        "Different units can't be summed into “total visibility.”",
        "A unified journey is implied, rarely proven.",
        "Paid can mask or cannibalize organic — or vice versa.",
      ]}
      image="/images/organic-paid-coordination/challenge-one-number.webp"
      alt="Laptop showing a monthly budget spreadsheet with charts"
    />
  );
}
