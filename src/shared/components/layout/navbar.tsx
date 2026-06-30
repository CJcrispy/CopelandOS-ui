"use client";

import { usePathname } from "next/navigation";
import { Palette } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { SearchBar } from "@/shared/components/search-bar";
import { ThemeSelector } from "@/shared/components/theme-selector";
import { UserMenu } from "@/shared/components/user-menu";
import { useUIStore } from "@/features/ui/stores/ui-store";

export function Navbar() {
  const pathname = usePathname();
  const { globalSearchQuery, setGlobalSearchQuery } = useUIStore();

  const isCollections = pathname.startsWith("/collections");

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 border-b border-border/60 bg-background/85 px-4 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <SidebarTrigger className="-ml-1" />

      <div className="hidden flex-1 md:block">
        <SearchBar
          value={globalSearchQuery}
          onChange={setGlobalSearchQuery}
          placeholder={
            isCollections
              ? "Search collections..."
              : "Search your library, games, recipes..."
          }
        />
      </div>

      <div className="ml-auto flex items-center gap-1">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" aria-label="Theme settings">
                <Palette className="size-4" />
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-72 p-4">
            <ThemeSelector />
          </DropdownMenuContent>
        </DropdownMenu>

        <UserMenu showName />
      </div>
    </header>
  );
}
