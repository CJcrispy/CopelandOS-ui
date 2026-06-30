import Link from "next/link";
import { BookOpen } from "lucide-react";

import { APP_NAME, PUBLIC_COLLECTION_NAV_ITEMS } from "@/shared/constants/navigation";
import { ROUTES } from "@/shared/constants/routes";
import { PageContainer } from "@/shared/components/page-container";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border/50 bg-muted/20">
      <PageContainer className="py-12" size="wide">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 sm:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <BookOpen className="size-4" />
              </div>
              <span className="font-semibold">{APP_NAME}</span>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground text-pretty">
              A calm, personal platform for your family&apos;s books, games, recipes, and
              everyday rhythms.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Collections</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {PUBLIC_COLLECTION_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-foreground">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Account</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href={ROUTES.login} className="transition-colors hover:text-foreground">
                  Login
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.dashboard}
                  className="transition-colors hover:text-foreground"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-border/40 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {APP_NAME}. Built for everyday joy.
        </p>
      </PageContainer>
    </footer>
  );
}
