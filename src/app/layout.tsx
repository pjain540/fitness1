import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { FloatingGuideWidget } from "@/components/layout/FloatingGuideWidget";

export const metadata: Metadata = {
  title: "FitSphere — Premium Fitness Studio & Smart Diet Planner",
  description:
    "Elite strength & conditioning studio, certified personal trainers, interactive diet planner, and verified member results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
          {children}
          <FloatingGuideWidget />
        </Providers>
      </body>
    </html>
  );
}
