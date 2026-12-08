import CheckPage, { checkMetadata } from "@/components/checks/CheckPage";

export const metadata = checkMetadata("cough", "fr");

export default function Page() {
  return <CheckPage check="cough" locale="fr" />;
}
