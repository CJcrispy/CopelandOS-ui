"use client";

import { Palette } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeSelector } from "@/shared/components/theme-selector";
import { UserMenu } from "@/shared/components/user-menu";

export function Navbar() {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="mx-auto flex h-16 w-full max-w-[100rem] shrink-0 items-center gap-1 px-4 md:px-6">
      <p className="font-heading mr-auto text-lg font-medium">{today}</p>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="ghost" size="icon" aria-label="Theme settings">
              <Palette className="size-4" />
            </Button>
          }
        />
        <DropdownMenuContent align="end" className="w-80 p-4">
          <ThemeSelector />
        </DropdownMenuContent>
      </DropdownMenu>

      <UserMenu showName />
    </header>
  );
}
