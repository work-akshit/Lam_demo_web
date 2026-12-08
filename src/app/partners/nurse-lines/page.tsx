import SolutionPage, { solutionMetadata } from "@/components/partners/SolutionPage";

export const metadata = solutionMetadata("en", "nurse");

export default function Page() {
  return <SolutionPage locale="en" kind="nurse" />;
}
