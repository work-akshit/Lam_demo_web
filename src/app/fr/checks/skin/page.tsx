import CheckPage, { checkMetadata } from "@/components/checks/CheckPage";

export const metadata = checkMetadata("skin", "fr");

export default function Page() {
  return <CheckPage check="skin" locale="fr" />;
}
