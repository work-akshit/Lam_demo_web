import CheckPage, { checkMetadata } from "@/components/checks/CheckPage";

export const metadata = checkMetadata("head", "en");

export default function Page() {
  return <CheckPage check="head" locale="en" />;
}
