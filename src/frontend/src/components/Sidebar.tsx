import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  PiggyBank,
  Receipt,
  Settings,
  X,
  Zap,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Expenses", href: "/expenses", icon: Receipt },
  { label: "Budgets", href: "/budgets", icon: PiggyBank },
  { label: "Settings", href: "/settings", icon: Settings },
];

interface SidebarProps {
  onClose?: () => void;
  isMobileDrawer?: boolean;
}

export function Sidebar({ onClose, isMobileDrawer = false }: SidebarProps) {
  const { pathname } = useRouterState({ select: (s) => s.location });
  const { isAuthenticated, logout, shortPrincipal } = useAuth();

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-card border-r border-border",
        isMobileDrawer ? "w-72" : "w-64",
      )}
      data-ocid="sidebar"
    >
      {/* Logo & Brand */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-border">
        <Link
          to="/dashboard"
          className="flex items-center gap-2.5 group"
          data-ocid="sidebar.logo_link"
          onClick={onClose}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 group-hover:bg-primary/25 transition-colors duration-200">
            <Zap className="h-4 w-4 text-primary" strokeWidth={2.5} />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            <span className="text-primary">Aura</span>Tracker
          </span>
        </Link>
        {isMobileDrawer && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close menu"
            className="h-8 w-8"
            data-ocid="sidebar.close_button"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav
        className="flex-1 px-3 py-4 space-y-0.5"
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={onClose}
              data-ocid={`sidebar.nav_${item.label.toLowerCase()}_link`}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {/* Active indicator bar */}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full bg-primary" />
              )}
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0 transition-colors duration-200",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-foreground",
                )}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {isAuthenticated && (
        <div className="px-3 pb-4 border-t border-border pt-3">
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-muted/50 mb-2">
            <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-primary">
                {shortPrincipal?.[0]?.toUpperCase() ?? "U"}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-foreground truncate">
                {shortPrincipal ?? "Anonymous"}
              </p>
              <p className="text-[10px] text-muted-foreground">
                Internet Identity
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-muted-foreground hover:text-destructive text-xs"
            onClick={() => {
              onClose?.();
              logout();
            }}
            data-ocid="sidebar.logout_button"
          >
            Sign out
          </Button>
        </div>
      )}
    </aside>
  );
}
