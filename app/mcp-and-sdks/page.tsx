import {
  McpSdksHero,
  McpGetStartedPaths,
  HowMcpWorks,
  McpReleaseStatus,
  McpCompatibility,
  McpToolEffects,
  McpAuthorizationScope,
  McpSecurityTrustBoundary,
  McpSdks,
  McpSyntheticExample,
  McpTroubleshootingAndSupport,
  McpRelatedDeveloperDocs,
  McpFaq,
} from "@/components/mcp-and-sdks";

export default function McpAndSdksPage() {
  return (
    <main>
      <McpSdksHero />
      <McpGetStartedPaths />
      <HowMcpWorks />
      <McpReleaseStatus />
      <McpCompatibility />
      <McpToolEffects />
      <McpAuthorizationScope />
      <McpSecurityTrustBoundary />
      <McpSdks />
      <McpSyntheticExample />
      <McpTroubleshootingAndSupport />
      <McpRelatedDeveloperDocs />
      <McpFaq />
    </main>
  );
}
