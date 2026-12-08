import InvestorsPage, { investorsMetadata } from "@/components/info/InvestorsPage";

export const metadata = investorsMetadata("fr");

export default function Page() {
  return <InvestorsPage locale="fr" />;
}
