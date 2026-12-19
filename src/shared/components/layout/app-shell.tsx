"use client";

import { AppRail } from "@/shared/components/layout/app-rail";
import { Navbar } from "@/shared/components/layout/navbar";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen">
      <AppRail />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />
        <main className="mx-auto flex w-full max-w-[100rem] flex-1 flex-col px-4 pb-28 md:px-6 md:pb-8">
          {children}
        </main>
      </div>
    </div>
  );
}
