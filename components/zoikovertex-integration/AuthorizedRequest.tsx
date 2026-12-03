import { MessageIcon } from "@/components/ai-visibility/icons";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { CheckCircleIcon } from "@/components/rank-tracking/icons";
import { LockIcon } from "@/components/technical-site-audits/icons";

/** Section 7 — The authorized request (what crosses over — and what never does) */
export default function AuthorizedRequest() {
  return (
    <IconCardGrid
      eyebrow="The authorized request"
      title="What crosses over — and what never does"
      intro="A handoff carries just enough context to act, and none of what should stay behind."
      items={[
        { Icon: MessageIcon, title: "Topic & intent", text: "What the decision is about." },
        { Icon: FileSearchIcon, title: "Source context", text: "The evidence it rests on, with limits." },
        { Icon: CheckCircleIcon, title: "Scope of the grant", text: "Exactly what was authorized." },
        { Icon: LockIcon, title: "Not: raw tenant data", text: "Private evidence stays in ZoiQuest." },
        { Icon: LockIcon, title: "Not: credentials", text: "No tokens or identities are shared." },
        { Icon: LockIcon, title: "Not: standing access", text: "A grant is scoped, not a blanket key." },
      ]}
    />
  );
}
