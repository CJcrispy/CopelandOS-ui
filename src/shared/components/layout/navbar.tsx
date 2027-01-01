"use client";

import { Palette } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MobileDrawer } from "@/shared/components/layout/mobile-nav";
import { ThemeSelector } from "@/shared/components/theme-selector";
import { UserMenu } from "@/shared/components/user-menu";

export function Navbar() {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-background/90 sticky top-0 z-20 mx-auto flex h-14 w-full max-w-[100rem] shrink-0 items-center gap-2 px-3 backdrop-blur-xl md:static md:h-16 md:gap-1 md:bg-transparent md:px-6 md:backdrop-blur-none">
      <MobileDrawer />
      <p className="font-heading mr-auto text-lg font-medium">{today}</p>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:inline-flex"
              aria-label="Theme settings"
            >
              <Palette className="size-4" />
            </Button>
          }
        />
        <DropdownMenuContent align="end" className="w-80 p-4">
          <ThemeSelector />
        </DropdownMenuContent>
      </DropdownMenu>

      <UserMenu showName className="hidden md:inline-flex" />
    </header>
  );
}
