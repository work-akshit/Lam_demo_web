import SolutionPage, { solutionMetadata } from "@/components/partners/SolutionPage";

export const metadata = solutionMetadata("en", "api");

export default function Page() {
  return <SolutionPage locale="en" kind="api" />;
}
