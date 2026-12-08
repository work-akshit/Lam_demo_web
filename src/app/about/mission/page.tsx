import MissionPage, { missionMetadata } from "@/components/info/MissionPage";

export const metadata = missionMetadata("en");

export default function Page() {
  return <MissionPage locale="en" />;
}
