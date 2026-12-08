import TeamPage, { teamMetadata } from "@/components/info/TeamPage";

export const metadata = teamMetadata("fr");

export default function Page() {
  return <TeamPage locale="fr" />;
}
