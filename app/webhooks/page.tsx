import {
  WebhooksHero,
  WebhooksQuickStart,
  WebhooksEventLifecycle,
  WebhooksEventTypesAndSchema,
  WebhooksVerifyDelivery,
  WebhooksKeyRotation,
  WebhooksSetupRequirements,
  WebhooksDeliverySemantics,
  WebhooksRetriesAndReplay,
  WebhooksSafetyAndEscalation,
  WebhooksNeighbouringDocs,
  WebhooksFaq,
} from "@/components/webhooks";

export default function WebhooksPage() {
  return (
    <main>
      <WebhooksHero />
      <WebhooksQuickStart />
      <WebhooksEventLifecycle />
      <WebhooksEventTypesAndSchema />
      <WebhooksVerifyDelivery />
      <WebhooksKeyRotation />
      <WebhooksSetupRequirements />
      <WebhooksDeliverySemantics />
      <WebhooksRetriesAndReplay />
      <WebhooksSafetyAndEscalation />
      <WebhooksNeighbouringDocs />
      <WebhooksFaq />
    </main>
  );
}
