import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TextLink - Affordable SMS Marketing Platform",
  description: "Send SMS for less than a penny through your own Android device. Bulk SMS campaigns, two-way conversations, and REST API access.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
