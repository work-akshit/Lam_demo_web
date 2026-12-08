import InvestorsPage, { investorsMetadata } from "@/components/info/InvestorsPage";

export const metadata = investorsMetadata("en");

export default function Page() {
  return <InvestorsPage locale="en" />;
}
