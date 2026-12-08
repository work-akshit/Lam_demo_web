import SolutionPage, { solutionMetadata } from "@/components/partners/SolutionPage";

export const metadata = solutionMetadata("fr", "api");

export default function Page() {
  return <SolutionPage locale="fr" kind="api" />;
}
