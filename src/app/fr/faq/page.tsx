import FaqPage, { faqMetadata } from "@/components/info/FaqPage";

export const metadata = faqMetadata("fr");

export default function Page() {
  return <FaqPage locale="fr" />;
}
