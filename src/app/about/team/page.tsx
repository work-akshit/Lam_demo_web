import TeamPage, { teamMetadata } from "@/components/info/TeamPage";

export const metadata = teamMetadata("en");

export default function Page() {
  return <TeamPage locale="en" />;
}
