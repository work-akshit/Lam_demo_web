import ContactPage, { contactMetadata } from "@/components/info/ContactPage";

export const metadata = contactMetadata("fr");

export default function Page() {
  return <ContactPage locale="fr" />;
}
