import CheckPage, { checkMetadata } from "@/components/checks/CheckPage";

export const metadata = checkMetadata("vitals", "en");

export default function Page() {
  return <CheckPage check="vitals" locale="en" />;
}
