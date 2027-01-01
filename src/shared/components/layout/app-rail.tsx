"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen } from "lucide-react";

import { useAuth } from "@/features/auth/context/auth-context";
import {
  APP_NAME,
  AUTH_NAV_ITEMS,
  OWNER_NAV_ITEMS,
} from "@/shared/constants/navigation";
import { ROUTES } from "@/shared/constants/routes";
import { getNavIcon } from "@/shared/lib/nav-icons";
import { cn } from "@/lib/utils";

/** Floating pill on the left from `md`. Phones get the tab bar and drawer in mobile-nav. */
export function AppRail() {
  const pathname = usePathname();
  const { hasRole } = useAuth();
  const items = [...AUTH_NAV_ITEMS, ...(hasRole("OWNER") ? OWNER_NAV_ITEMS : [])];

  return (
    <nav
      aria-label="Main navigation"
      className="border-sidebar-border bg-sidebar text-sidebar-foreground sticky top-4 z-30 my-4 ml-4 hidden h-fit max-h-[calc(100dvh-2rem)] w-20 shrink-0 [scrollbar-width:none] flex-col gap-1 self-start overflow-x-hidden overflow-y-auto rounded-full border p-2 shadow-lg backdrop-blur-xl md:flex"
    >
      <Link
        href={ROUTES.dashboard}
        aria-label={APP_NAME}
        className="bg-sidebar-foreground text-sidebar focus-visible:ring-sidebar-ring dark:text-background mb-2 flex aspect-square w-full shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-2"
      >
        <BookOpen className="size-5" />
      </Link>

      {items.map((item) => {
        const Icon = getNavIcon(item.icon);
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "focus-visible:ring-sidebar-ring flex w-full shrink-0 flex-col items-center gap-1 rounded-3xl px-1 py-2 text-[0.6875rem] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset",
              isActive
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            )}
          >
            <Icon className="size-[1.125rem]" aria-hidden="true" />
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}
