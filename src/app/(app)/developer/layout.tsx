import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Developer",
  description: "Internal developer tools for CopelandOS owners.",
};

export default function DeveloperLayout({ children }: { children: React.ReactNode }) {
  return children;
}
