import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AIPsy | دستیار هوشمند روان‌شناس", description: "سامانه مدیریت و مستندسازی پرونده‌های درمانی" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}