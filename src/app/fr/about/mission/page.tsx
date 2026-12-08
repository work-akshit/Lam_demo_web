import MissionPage, { missionMetadata } from "@/components/info/MissionPage";

export const metadata = missionMetadata("fr");

export default function Page() {
  return <MissionPage locale="fr" />;
}
