import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { useRouterState } from "@tanstack/react-router";
import { LogOut, Menu, Moon, Sun, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Sidebar } from "./Sidebar";

function getPageTitle(pathname: string): string {
  if (pathname === "/dashboard") return "Dashboard";
  if (pathname.startsWith("/expenses")) return "Expenses";
  if (pathname.startsWith("/budgets")) return "Budgets";
  if (pathname.startsWith("/settings")) return "Settings";
  return "AuraTracker";
}

interface HeaderProps {
  onSearch?: (query: string) => void;
  searchValue?: string;
}

export function Header({ onSearch, searchValue = "" }: HeaderProps) {
  const { isAuthenticated, logout, shortPrincipal } = useAuth();
  const { pathname } = useRouterState({ select: (s) => s.location });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("auratracker-theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const dark = saved ? saved === "dark" : prefersDark;
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("auratracker-theme", next ? "dark" : "light");
  };

  const pageTitle = getPageTitle(pathname);
  const showSearch = pathname.startsWith("/expenses");

  return (
    <>
      <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-card/95 backdrop-blur-md px-4 shadow-subtle">
        {/* Mobile hamburger */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden h-8 w-8"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
          data-ocid="header.hamburger_button"
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Mobile brand */}
        <span className="md:hidden font-display font-bold text-base text-foreground">
          <span className="text-primary">Aura</span>Tracker
        </span>

        {/* Page title (desktop) */}
        <span className="hidden md:block font-display font-semibold text-foreground text-base">
          {pageTitle}
        </span>

        <div className="flex-1" />

        {/* Search (expenses page) */}
        {showSearch && (
          <div className="hidden sm:flex relative">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearch?.(e.target.value)}
              placeholder="Search expenses…"
              className="h-8 w-56 rounded-md bg-muted border border-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-all duration-200"
              data-ocid="header.search_input"
            />
          </div>
        )}

        {/* Theme toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="h-8 w-8"
          data-ocid="header.theme_toggle"
        >
          {isDark ? (
            <Sun className="h-4 w-4 text-accent" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </Button>

        {/* User dropdown */}
        {isAuthenticated && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full bg-primary/15 hover:bg-primary/25"
                aria-label="User menu"
                data-ocid="header.user_menu_button"
              >
                <User className="h-4 w-4 text-primary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-52"
              data-ocid="header.user_dropdown"
            >
              <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">
                Signed in as
                <br />
                <span className="font-mono text-foreground font-medium">
                  {shortPrincipal}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive cursor-pointer"
                onClick={logout}
                data-ocid="header.logout_button"
              >
                <LogOut className="mr-2 h-3.5 w-3.5" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </header>

      {/* Mobile sidebar drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          className="p-0 w-72"
          data-ocid="header.mobile_sidebar"
        >
          <Sidebar onClose={() => setMobileOpen(false)} isMobileDrawer />
        </SheetContent>
      </Sheet>
    </>
  );
}
