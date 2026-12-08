import { IMG, PhotoCta } from "./ui";

/** Section 15 — Next step (closing CTA) */
export default function Cta() {
  return (
    <PhotoCta
      image={`${IMG}/cta-laptop-review.webp`}
      lines={["See how content prioritization is being", "designed"]}
      text={[
        "A demo is an evaluation conversation about the method — not a live",
        "recommendation engine. We’ll walk through the outcome classes,",
        "evidence conditions and the human approval step.",
      ]}
      secondary={{ href: "#method", label: "Explore the method" }}
    />
  );
}
