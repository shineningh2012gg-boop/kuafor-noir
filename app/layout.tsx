import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KUAFOR NOIR | Hair Atelier",
  description: "KUAFOR NOIR. Saç kesimi, renklendirme, bakım ve online randevu.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}