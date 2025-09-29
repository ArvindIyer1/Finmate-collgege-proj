import AppShell from "@/components/layout/app-shell";
import GroupDetailsPage from "./group-details-page";

export default function GroupPage({ params }: { params: { id: string } }) {
  return (
    <AppShell>
      <GroupDetailsPage groupId={params.id} />
    </AppShell>
  );
}
