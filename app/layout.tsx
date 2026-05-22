import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Madina | Portfolio",
  description: "Frontend Developer & UI Designer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
