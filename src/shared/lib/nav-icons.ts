"use client";

import {
  BookOpen,
  Calendar,
  ChefHat,
  Code,
  FolderKanban,
  Gamepad2,
  HeartHandshake,
  Home,
  LayoutDashboard,
  Library,
  Settings,
  SprayCan,
  Target,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  BookOpen,
  Gamepad2,
  ChefHat,
  Calendar,
  User,
  Settings,
  Users,
  Home,
  Library,
  Code,
  FolderKanban,
  HeartHandshake,
  SprayCan,
  Target,
};

export function getNavIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? LayoutDashboard;
}
