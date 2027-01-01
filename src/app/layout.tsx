import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";

import { AppProviders } from "@/providers/app-providers";
import { ACCENT_STORAGE_KEY, APP_NAME } from "@/shared/constants/navigation";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Sets the saved theme before the first paint, so pages don't flash the default one.
const applySavedTheme = `try{document.documentElement.dataset.accent=JSON.parse(localStorage.getItem("${ACCENT_STORAGE_KEY}")).state.accent}catch{}`;

export const metadata: Metadata = {
  title: {
    default: APP_NAME,
    template: `%s · ${APP_NAME}`,
  },
  description: "Your personal hub for books, games, recipes, and life.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} scroll-smooth`}
      data-accent="hearth"
    >
      <body className="min-h-screen antialiased">
        <script dangerouslySetInnerHTML={{ __html: applySavedTheme }} />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
