import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aki Alegre - Developer & Designer",
  description:
    "Portfolio of Akina Rexzel Ann Alegre, an IT student building practical software and thoughtful digital products.",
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
