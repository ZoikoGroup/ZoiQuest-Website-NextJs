import {
  ExplainVisibilityHero,
  ExplainVisibilitySections,
  ExplainVisibilityOutroSections,
} from "@/components/footer-explain-visibility-changes";

export default function FooterExplainVisibilityChangesPage() {
  return (
    <main>
      <ExplainVisibilityHero />
      <ExplainVisibilitySections />
      <ExplainVisibilityOutroSections />
    </main>
  );
}
