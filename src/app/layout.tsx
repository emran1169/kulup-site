import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KAÖT | Kültürlerarası Öğrenci Topluluğu",
  description: "Farklı kültürler, ortak deneyimler ve yeni arkadaşlıklar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
