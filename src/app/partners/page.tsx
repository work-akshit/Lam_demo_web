import PartnersHome, { partnersHomeMetadata } from "@/components/partners/PartnersHome";

export const metadata = partnersHomeMetadata("en");

export default function Page() {
  return <PartnersHome locale="en" />;
}
