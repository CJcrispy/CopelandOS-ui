import { AdaptiveShell } from "@/shared/components/layout/adaptive-shell";

export default function CollectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdaptiveShell>{children}</AdaptiveShell>;
}
