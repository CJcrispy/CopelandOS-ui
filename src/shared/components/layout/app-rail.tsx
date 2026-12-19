"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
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

/** Floating pill: vertical on the left from `md`, a scrollable dock on phones. */
export function AppRail() {
  const pathname = usePathname();
  const { hasRole } = useAuth();
  const navRef = useRef<HTMLElement>(null);
  const items = [...AUTH_NAV_ITEMS, ...(hasRole("OWNER") ? OWNER_NAV_ITEMS : [])];

  // Keeps the current page visible when the phone dock is scrolled sideways.
  useEffect(() => {
    navRef.current
      ?.querySelector("[aria-current]")
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [pathname]);

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className={cn(
        "border-sidebar-border bg-sidebar text-sidebar-foreground fixed inset-x-3 bottom-3 z-30 flex [scrollbar-width:none] gap-1 overflow-x-auto rounded-full border p-1.5 shadow-xl backdrop-blur-xl",
        "md:sticky md:inset-auto md:top-4 md:my-4 md:ml-4 md:h-fit md:max-h-[calc(100dvh-2rem)] md:w-20 md:shrink-0 md:flex-col md:self-start md:overflow-x-hidden md:overflow-y-auto md:p-2 md:shadow-lg",
      )}
    >
      <Link
        href={ROUTES.dashboard}
        aria-label={APP_NAME}
        className="bg-sidebar-foreground text-sidebar focus-visible:ring-sidebar-ring dark:text-background mb-2 hidden aspect-square w-full shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-2 md:flex"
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
              "focus-visible:ring-sidebar-ring flex min-w-[4.6rem] flex-1 shrink-0 flex-col items-center gap-1 rounded-full px-1 py-2 text-[0.6875rem] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset md:w-full md:min-w-0 md:flex-none md:rounded-3xl",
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
