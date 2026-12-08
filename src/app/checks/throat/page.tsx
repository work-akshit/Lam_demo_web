import CheckPage, { checkMetadata } from "@/components/checks/CheckPage";

export const metadata = checkMetadata("throat", "en");

export default function Page() {
  return <CheckPage check="throat" locale="en" />;
}
