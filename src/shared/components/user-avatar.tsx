import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { User } from "@/shared/types/user";

interface UserAvatarProps {
  user?: Pick<User, "displayName"> | null;
  className?: string;
  fallbackClassName?: string;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function UserAvatar({ user, className, fallbackClassName }: UserAvatarProps) {
  const initials = user?.displayName ? getInitials(user.displayName) : "?";

  return (
    <Avatar className={cn("size-8", className)}>
      <AvatarFallback className={cn("text-xs font-medium", fallbackClassName)}>
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
