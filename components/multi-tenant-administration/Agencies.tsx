import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 9 — For agencies (independently authorized clients, kept apart) */
export default function Agencies() {
  return (
    <SplitFeature
      imageSide="left"
      eyebrow="For agencies"
      lines={["Independently authorized", "clients, kept apart"]}
      intro="Running many clients doesn't mean they can see each other. Client-aware scope is a conditional principle here — one client's authorization never exposes another's data."
      points={[
        "Each client authorized independently.",
        "No shared-client exposure across workspaces.",
        "Isolation confirmed with real evidence, on request.",
      ]}
      image="/images/multi-tenant-administration/agencies-client-aware-isolation.webp"
      alt="Three colleagues reviewing documents beside a laptop in a meeting room"
    />
  );
}
