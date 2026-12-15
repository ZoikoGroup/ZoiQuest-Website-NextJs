import {
  SubprocessorsHero,
  RoleDefinitions,
  SupplierCategories,
  LocationDimensions,
  DataCategories,
  ResidencyVsTransfer,
  RegionCommitments,
  ChangeNotices,
  ChangeHistory,
  EvidenceLimitations,
  ObjectionsAndQuestions,
  RelatedGovernance,
  ResidencyFaq,
} from "@/components/subprocessors-residency";

export default function SubprocessorAndResidencyPage() {
  return (
    <main>
      <SubprocessorsHero />
      <RoleDefinitions />
      <SupplierCategories />
      <LocationDimensions />
      <DataCategories />
      <ResidencyVsTransfer />
      <RegionCommitments />
      <ChangeNotices />
      <ChangeHistory />
      <EvidenceLimitations />
      <ObjectionsAndQuestions />
      <RelatedGovernance />
      <ResidencyFaq />
    </main>
  );
}
