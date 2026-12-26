export interface NavItem {
  label: string;
  href: string;
  icon:
    | "overview"
    | "repositories"
    | "tasks"
    | "activity"
    | "pull-requests"
    | "settings";
  description: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  {
    label: "Overview",
    href: "/",
    icon: "overview",
    description: "Service topology and foundation health endpoints.",
  },
  {
    label: "Repositories",
    href: "/repositories",
    icon: "repositories",
    description: "Connected GitHub repositories and codebase index state.",
  },
  {
    label: "Tasks",
    href: "/tasks",
    icon: "tasks",
    description: "Software engineering tasks and implementation plans.",
  },
  {
    label: "Agent Activity",
    href: "/activity",
    icon: "activity",
    description: "Execution traces, test runs, and debugging iterations.",
  },
  {
    label: "Pull Requests",
    href: "/pull-requests",
    icon: "pull-requests",
    description: "Diff reviews and human-in-the-loop PR approvals.",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: "settings",
    description: "Workspace, integration, and execution guardrails.",
  },
] as const;

export function getNavItemByPathname(pathname: string): NavItem | undefined {
  return NAV_ITEMS.find((item) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
  );
}
