import type { Metadata } from "next";

import { CommandCenterView } from "@/features/household/components/command-center-view";

export const metadata: Metadata = {
  title: "Command center",
};

export default function HouseholdPage() {
  return <CommandCenterView />;
}
