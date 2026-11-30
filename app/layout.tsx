import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Little Treat | Café",
  description: "A cozy corner for great coffee, pastries, and good vibes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
