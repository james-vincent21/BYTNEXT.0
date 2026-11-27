import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BytNext | Make your next move",
  description: "Custom software, proxy access, and applied AI for your business.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
