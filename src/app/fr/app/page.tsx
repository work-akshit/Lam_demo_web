import AppPage, { appMetadata } from "@/components/app/AppPage";

export const metadata = appMetadata("fr");

export default function Page() {
  return <AppPage locale="fr" />;
}
