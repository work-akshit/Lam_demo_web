import BookPilotPage, { bookPilotMetadata } from "@/components/partners/BookPilotPage";

export const metadata = bookPilotMetadata("fr");

export default function Page() {
  return <BookPilotPage locale="fr" />;
}
