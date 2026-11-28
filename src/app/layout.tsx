import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nofa Amandasari — Portofolio Web Developer",
  description:
    "Portofolio Nofa Amandasari, lulusan S1 Informatika Universitas Muhammadiyah Semarang (IPK 3.63). Fokus pada Web Development (Frontend, Backend & Database).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#0C0A09] text-[#F5F2EB] antialiased selection:bg-[#E88C5D]/30 selection:text-[#F3B391]"
      >
        {children}
      </body>
    </html>
  );
}
