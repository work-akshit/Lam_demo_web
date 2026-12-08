import CheckPage, { checkMetadata } from "@/components/checks/CheckPage";

export const metadata = checkMetadata("cough", "en");

export default function Page() {
  return <CheckPage check="cough" locale="en" />;
}
