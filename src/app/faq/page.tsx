import FaqPage, { faqMetadata } from "@/components/info/FaqPage";

export const metadata = faqMetadata("en");

export default function Page() {
  return <FaqPage locale="en" />;
}
