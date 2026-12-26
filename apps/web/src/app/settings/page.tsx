import { SectionNotice } from "@/components/workspace/section-notice";

export default function SettingsPage() {
  return (
    <SectionNotice
      title="Settings"
      description="Configure workspace policies, GitHub App permissions, and sandbox execution limits."
      milestone="Phase 2–4"
      plannedScope={[
        "Manage GitHub App connection status and repository permissions.",
        "Configure execution timeouts, test isolation limits, and approval policies.",
        "Inspect service connectivity and environment metadata.",
      ]}
    />
  );
}
