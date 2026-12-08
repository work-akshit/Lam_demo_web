import CheckPage, { checkMetadata } from "@/components/checks/CheckPage";

export const metadata = checkMetadata("skin", "en");

export default function Page() {
  return <CheckPage check="skin" locale="en" />;
}
