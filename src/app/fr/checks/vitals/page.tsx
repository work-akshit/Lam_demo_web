import CheckPage, { checkMetadata } from "@/components/checks/CheckPage";

export const metadata = checkMetadata("vitals", "fr");

export default function Page() {
  return <CheckPage check="vitals" locale="fr" />;
}
