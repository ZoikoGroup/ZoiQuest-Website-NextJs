import type { Metadata } from "next";
import {
  Agencies,
  Audience,
  Cta,
  Dimensions,
  Downstream,
  EvidenceBanner,
  Faq,
  Hero,
  Hierarchy,
  OperatingModel,
  Questions,
  Roles,
  SecurityPrinciple,
  TwoKinds,
} from "@/components/multi-tenant-administration";

export const metadata: Metadata = {
  title: "Multi-Tenant Administration | ZoiQuest Search Intelligence",
  description:
    "Govern workspaces without blurring tenant boundaries. Understand how organization, tenant, workspace, brand and market relate — and how access is meant to be decided.",
};

export default function MultiTenantAdministrationPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — One organization, many workspaces — no blurred lines */}
      <OperatingModel />
      {/* Section 3 — These are different dimensions — don't assume they line up */}
      <Dimensions />
      {/* Section 4 — Visibility is not authorization */}
      <SecurityPrinciple />
      {/* Section 5 — The questions administrators ask */}
      <Questions />
      {/* Section 6 — Public intelligence and tenant overlays stay separate */}
      <TwoKinds />
      {/* Section 7 — A hierarchy you can reason about */}
      <Hierarchy />
      {/* Section 8 — Separation of duties, by design */}
      <Roles />
      {/* Section 9 — Independently authorized clients, kept apart */}
      <Agencies />
      {/* Section 10 — Permissions are meant to travel — conditionally */}
      <Downstream />
      {/* Section 11 — The people who answer for it */}
      <Audience />
      {/* Section 12 — Boundaries you can explain. Access you can enforce. */}
      <EvidenceBanner />
      {/* Section 13 — Multi-tenant administration FAQ */}
      <Faq />
      {/* Section 14 — Ready to review the tenancy model? */}
      <Cta />
    </div>
  );
}
