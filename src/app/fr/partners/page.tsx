import PartnersHome, { partnersHomeMetadata } from "@/components/partners/PartnersHome";

export const metadata = partnersHomeMetadata("fr");

export default function Page() {
  return <PartnersHome locale="fr" />;
}
