"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/features/auth/context/auth-context";
import { AnimatedButton } from "@/shared/components/animated-button";
import { ThemeSelector } from "@/shared/components/theme-selector";
import { UserMenu } from "@/shared/components/user-menu";
import {
  APP_NAME,
  COLLECTION_NAV_ITEMS,
  PUBLIC_NAV_ITEMS,
} from "@/shared/constants/navigation";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/lib/utils";

export function PublicNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleCollectionItems = COLLECTION_NAV_ITEMS.filter(
    (item) => !("authOnly" in item && item.authOnly) || isAuthenticated,
  );

  const isCollectionsActive =
    pathname.startsWith("/collections") || pathname.startsWith("/projects");

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={ROUTES.home}
          className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <BookOpen className="size-4" />
          </div>
          <span className="text-lg font-semibold tracking-tight">{APP_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {PUBLIC_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
                pathname === item.href && "bg-muted text-foreground",
              )}
            >
              {item.title}
            </Link>
          ))}

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  className={cn("gap-1", isCollectionsActive && "bg-muted")}
                >
                  Browse
                  <ChevronDown className="size-4" />
                </Button>
              }
            />
            <DropdownMenuContent align="start">
              {visibleCollectionItems.map((item) => (
                <DropdownMenuItem
                  key={item.href}
                  onClick={() => router.push(item.href)}
                >
                  {item.title}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isAuthenticated ? (
            <UserMenu showName />
          ) : (
            <AnimatedButton render={<Link href={ROUTES.login} />}>Login</AnimatedButton>
          )}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-border/60 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted"
                onClick={() => setMobileOpen(false)}
              >
                {item.title}
              </Link>
            ))}
            <p className="px-3 pt-3 pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Collections
            </p>
            {visibleCollectionItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
                onClick={() => setMobileOpen(false)}
              >
                {item.title}
              </Link>
            ))}
            <div className="mt-4 border-t border-border/60 pt-4">
              <ThemeSelector />
            </div>
            <div className="mt-4 flex justify-center">
              {isAuthenticated ? (
                <UserMenu />
              ) : (
                <AnimatedButton
                  className="w-full"
                  render={
                    <Link href={ROUTES.login} onClick={() => setMobileOpen(false)} />
                  }
                >
                  Login
                </AnimatedButton>
              )}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
