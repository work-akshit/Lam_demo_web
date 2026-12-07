import AppPage, { appMetadata } from "@/components/app/AppPage";

export const metadata = appMetadata("en");

export default function Page() {
  return <AppPage locale="en" />;
}
