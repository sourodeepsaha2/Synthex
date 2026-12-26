import { SectionNotice } from "@/components/workspace/section-notice";

export default function PullRequestsPage() {
  return (
    <SectionNotice
      title="Pull Requests"
      description="Review generated code diffs and explicitly approve pull requests before pushing to GitHub."
      milestone="Phase 4"
      plannedScope={[
        "Inspect unified diffs and automated self-review annotations.",
        "Approve or request revisions before creating GitHub pull requests.",
        "Link created PRs and CI check statuses back to originating tasks.",
      ]}
    />
  );
}
