"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@/features/auth/context/auth-context";
import { ThemeSelector } from "@/shared/components/theme-selector";
import { UserAvatar } from "@/shared/components/user-avatar";
import {
  AUTH_NAV_ITEMS,
  MOBILE_TAB_ITEMS,
  OWNER_NAV_ITEMS,
} from "@/shared/constants/navigation";
import { ROUTES } from "@/shared/constants/routes";
import { getNavIcon } from "@/shared/lib/nav-icons";
import { cn } from "@/lib/utils";

const TAB_HREFS: string[] = MOBILE_TAB_ITEMS.map(({ href }) => href);
const DRAWER_ITEMS = [
  { title: "Profile", href: ROUTES.profile, icon: "User" },
  ...AUTH_NAV_ITEMS.filter(({ href }) => !TAB_HREFS.includes(href)),
  { title: "Settings", href: ROUTES.settings, icon: "Settings" },
];

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Phones only: the main sections, one thumb tap away. */
export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="border-border bg-background/90 fixed inset-x-0 bottom-0 z-30 flex border-t pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      {MOBILE_TAB_ITEMS.map((item) => {
        const Icon = getNavIcon(item.icon);
        const isActive = isCurrent(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.title}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "focus-visible:ring-ring flex h-14 flex-1 items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-inset",
              isActive ? "text-primary" : "text-muted-foreground",
            )}
          >
            <Icon className="size-6" strokeWidth={isActive ? 2.5 : 1.75} aria-hidden />
          </Link>
        );
      })}
    </nav>
  );
}

/** Phones only: the avatar, which opens a drawer with everything that isn't a tab. */
export function MobileDrawer() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, hasRole, logout } = useAuth();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  const items = [...DRAWER_ITEMS, ...(hasRole("OWNER") ? OWNER_NAV_ITEMS : [])];

  const handleLogout = async () => {
    await logout();
    toast.success("You have been signed out.");
    router.push(ROUTES.home);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="size-11 rounded-full md:hidden"
            aria-label="Open menu"
          >
            <UserAvatar user={user} />
          </Button>
        }
      />
      <DialogContent className="data-open:slide-in-from-left data-closed:slide-out-to-left data-open:zoom-in-100 data-closed:zoom-out-100 top-0 left-0 flex h-dvh w-80 max-w-[85vw] translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto rounded-none p-0 duration-200 motion-reduce:animate-none md:hidden">
        <div className="space-y-3 p-5">
          <UserAvatar user={user} className="size-12" />
          <DialogTitle className="text-xl font-semibold">
            {user.displayName}
          </DialogTitle>
        </div>

        <nav aria-label="More" className="flex flex-col px-2">
          {items.map((item) => {
            const Icon = getNavIcon(item.icon);
            const isActive = isCurrent(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "hover:bg-muted focus-visible:ring-ring flex min-h-12 items-center gap-4 rounded-full px-3 text-lg outline-none focus-visible:ring-2 focus-visible:ring-inset",
                  isActive && "text-primary font-semibold",
                )}
              >
                <Icon className="size-6" aria-hidden />
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-5 border-t p-5">
          <ThemeSelector />
          <Button
            variant="destructive"
            size="lg"
            className="w-full"
            onClick={handleLogout}
          >
            <LogOut />
            Logout
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
