import IconCardGrid from "./IconCardGrid";

const ICON = "/images/challenge-agencies-consultancies/icons/";

/** Section 8 — Roles & approvals (Who sees, who approves — per engagement) */
export default function RolesApprovals() {
  return (
    <IconCardGrid
      bg="white"
      eyebrow="Roles & approvals"
      title="Who sees, who approves — per engagement"
      intro="A conceptual model for accountable delivery; actual access controls are confirmed with product documentation."
      items={[
        {
          icon: `${ICON}roles-author.svg`,
          title: "Author",
          text: "Prepares research within a client's context.",
        },
        {
          icon: `${ICON}roles-reviewer.svg`,
          title: "Reviewer",
          text: "Checks evidence before it's shared.",
        },
        {
          icon: `${ICON}roles-approver.svg`,
          title: "Approver",
          text: "Signs off what goes to the client.",
        },
        {
          icon: `${ICON}roles-stakeholder.svg`,
          title: "Client stakeholder",
          text: "Consent boundaries for shared recommendations.",
        },
        {
          icon: `${ICON}roles-non-crossing.svg`,
          title: "Non-crossing scope",
          text: "Roles don't span unrelated clients.",
        },
        {
          icon: `${ICON}roles-rights.svg`,
          title: "Rights",
          text: "Private sources and exports stay controlled.",
        },
      ]}
    />
  );
}
