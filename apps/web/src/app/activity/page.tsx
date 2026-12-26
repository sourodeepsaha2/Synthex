import { SectionNotice } from "@/components/workspace/section-notice";

export default function AgentActivityPage() {
  return (
    <SectionNotice
      title="Agent Activity"
      description="Inspect autonomous execution traces, sandboxed test output, and iterative failure debugging."
      milestone="Phase 3–4"
      plannedScope={[
        "Stream structured agent reasoning steps and tool invocations.",
        "Inspect isolated sandbox command execution and test logs.",
        "Audit retry loops, token budgets, and execution durations.",
      ]}
    />
  );
}
