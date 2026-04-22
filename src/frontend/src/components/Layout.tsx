import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
  onSearch?: (query: string) => void;
  searchValue?: string;
}

export function Layout({ children, onSearch, searchValue }: LayoutProps) {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Persistent sidebar — desktop only */}
      <div className="hidden md:flex md:shrink-0">
        <Sidebar />
      </div>

      {/* Main content area */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <Header onSearch={onSearch} searchValue={searchValue} />

        <main className="flex-1 overflow-y-auto">
          <div className="animate-fade-in">{children}</div>
        </main>
      </div>

      <Toaster richColors position="top-right" />
    </div>
  );
}
