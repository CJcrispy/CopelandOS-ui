"use client";

import { useRouter } from "next/navigation";
import { LogOut, Settings, User } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/features/auth/context/auth-context";
import { UserAvatar } from "@/shared/components/user-avatar";
import { ROUTES } from "@/shared/constants/routes";
import { getPrimaryRole } from "@/shared/types/user";
import { cn } from "@/lib/utils";

interface UserMenuProps {
  className?: string;
  showName?: boolean;
}

export function UserMenu({ className, showName = false }: UserMenuProps) {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    toast.success("You have been signed out.");
    router.push(ROUTES.home);
  };

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className={cn("relative h-9 gap-2 rounded-full px-2", className)}
            aria-label="Open user menu"
          >
            <UserAvatar user={user} className="size-8" />
            {showName ? (
              <span className="hidden text-sm font-medium sm:inline">{user.displayName}</span>
            ) : null}
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal">
            <div className="flex items-center gap-3">
              <UserAvatar user={user} className="size-10" />
              <div className="min-w-0 space-y-1">
                <p className="truncate text-sm font-medium">{user.displayName}</p>
                <Badge variant="secondary" className="text-[10px] uppercase">
                  {getPrimaryRole(user) ?? "MEMBER"}
                </Badge>
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push(ROUTES.profile)}>
          <User className="size-4" />
          My Profile
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push(ROUTES.settings)}>
          <Settings className="size-4" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={handleLogout}>
          <LogOut className="size-4" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
