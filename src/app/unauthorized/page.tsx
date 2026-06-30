import Link from "next/link";
import { ShieldAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/shared/constants/routes";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10">
        <ShieldAlert className="size-6 text-destructive" />
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Access denied</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          You don&apos;t have permission to view this page. Contact an owner if you
          believe this is a mistake.
        </p>
      </div>
      <div className="flex gap-3">
        <Button render={<Link href={ROUTES.dashboard} />}>Go to dashboard</Button>
        <Button variant="outline" render={<Link href={ROUTES.home} />}>
          Back to home
        </Button>
      </div>
    </div>
  );
}
