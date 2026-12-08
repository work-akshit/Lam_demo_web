import TrackersPage, { trackersMetadata } from "@/components/app/TrackersPage";

export const metadata = trackersMetadata("en");

export default function Page() {
  return <TrackersPage locale="en" />;
}
