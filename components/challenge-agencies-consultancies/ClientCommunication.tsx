import SplitSection from "./SplitSection";

/** Section 7 — Communicate it well (Evidence your clients can follow) */
export default function ClientCommunication() {
  return (
    <SplitSection
      bg="tint"
      imageSide="left"
      eyebrow="Communicate it well"
      lines={["Evidence your clients can", "follow"]}
      intro='Findings presented as evidence cards with clear review stages, so client services can explain the "why" — not just the "what" — and defend it in the room.'
      points={[
        "Evidence cards with source, period and caveats.",
        "Editorial review stages before anything ships.",
        "No fabricated performance figures in a deck.",
      ]}
      image="/images/challenge-agencies-consultancies/client-ready-communication.webp"
      alt="Client-ready communication"
    />
  );
}
