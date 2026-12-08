import LegalPage, { legalMetadata } from "@/components/info/LegalPage";

export const metadata = legalMetadata("fr", "privacy");

export default function Page() {
  return <LegalPage locale="fr" doc="privacy" />;
}
