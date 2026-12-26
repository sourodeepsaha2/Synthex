"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getNavItemByPathname } from "@/config/navigation";

interface TopBarProps {
  onOpenMobileMenu: () => void;
}

export function TopBar({ onOpenMobileMenu }: TopBarProps) {
  const pathname = usePathname();
  const activeItem = getNavItemByPathname(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Synthex</span>
          <span className="text-muted-foreground">/</span>
          <span className="font-medium text-foreground">
            {activeItem?.label ?? "Workspace"}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Badge variant="secondary">Day 1 · Foundation</Badge>
      </div>
    </header>
  );
}
