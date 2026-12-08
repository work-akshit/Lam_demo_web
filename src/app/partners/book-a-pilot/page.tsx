import BookPilotPage, { bookPilotMetadata } from "@/components/partners/BookPilotPage";

export const metadata = bookPilotMetadata("en");

export default function Page() {
  return <BookPilotPage locale="en" />;
}
