import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MATCHA MĀZU — Matcha, But More.",
  description: "Café-quality Japanese matcha iced lattes in six beautifully layered flavours.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
