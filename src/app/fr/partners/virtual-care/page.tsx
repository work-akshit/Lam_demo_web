import SolutionPage, { solutionMetadata } from "@/components/partners/SolutionPage";

export const metadata = solutionMetadata("fr", "virtual");

export default function Page() {
  return <SolutionPage locale="fr" kind="virtual" />;
}
