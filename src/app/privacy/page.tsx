import LegalPage, { legalMetadata } from "@/components/info/LegalPage";

export const metadata = legalMetadata("en", "privacy");

export default function Page() {
  return <LegalPage locale="en" doc="privacy" />;
}
