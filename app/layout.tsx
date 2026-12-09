import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maison Noir | Hair Atelier",
  description: "Saçınıza özel dokunuşlar. Kesim, renklendirme ve bakım deneyimi.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}