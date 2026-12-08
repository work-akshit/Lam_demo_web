import TrackersPage, { trackersMetadata } from "@/components/app/TrackersPage";

export const metadata = trackersMetadata("fr");

export default function Page() {
  return <TrackersPage locale="fr" />;
}
