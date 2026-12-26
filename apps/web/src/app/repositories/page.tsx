import { SectionNotice } from "@/components/workspace/section-notice";

export default function RepositoriesPage() {
  return (
    <SectionNotice
      title="Repositories"
      description="Manage connected GitHub repositories, indexing pipelines, and branch sync settings."
      milestone="Phase 2"
      plannedScope={[
        "Connect repositories via GitHub App installations.",
        "Track repository clone status and pgvector code embedding indexes.",
        "Configure default target branches and test commands per repository.",
      ]}
    />
  );
}
