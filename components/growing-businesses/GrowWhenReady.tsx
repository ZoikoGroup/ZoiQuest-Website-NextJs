import SplitSection from "./SplitSection";

/** Section 10 — Room to grow (Grow when you're ready — not before) */
export default function GrowWhenReady() {
  return (
    <SplitSection
      bg="white"
      eyebrow="Room to grow"
      lines={["Grow when you're ready — not", "before"]}
      intro="Start with what a small team needs today. As you add people and markets, the same platform grows with you toward team and enterprise capabilities."
      points={[
        "No pressure to buy capacity you don't use.",
        "A clear path to Mid-Market and Enterprise.",
        "No rip-and-replace later.",
      ]}
      image="/images/growing-businesses/grow-when-ready.webp"
      alt="Grow when ready"
      imageSide="right"
    />
  );
}
