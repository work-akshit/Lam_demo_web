import LegalPage, { legalMetadata } from "@/components/info/LegalPage";

export const metadata = legalMetadata("fr", "terms");

export default function Page() {
  return <LegalPage locale="fr" doc="terms" />;
}
