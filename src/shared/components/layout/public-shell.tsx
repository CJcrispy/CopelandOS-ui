import { PublicNav } from "@/shared/components/layout/public-nav";
import { SiteFooter } from "@/shared/components/layout/site-footer";

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col scroll-smooth">
      <PublicNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
