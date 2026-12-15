import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Заявки — Portfolio Consulting",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="antialiased">
      <body className="min-h-dvh bg-paper-2 font-sans text-ink">{children}</body>
    </html>
  );
}
