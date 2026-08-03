import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanity Animation Sample",
  description: "Content-driven animations powered by Sanity + Framer Motion",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
