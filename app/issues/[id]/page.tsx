import { IssueDetailsPage } from "@/features/issues/IssueDetailsPage";

export default function IssueDetailsWrapper({ params }: { params: { id: string } }) {
  return <IssueDetailsPage issueId={params.id} />;
}