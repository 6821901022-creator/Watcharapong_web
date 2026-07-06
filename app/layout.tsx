import type { Metadata } from "next";
import "./globals.css";
import Providers from "./components/Providers";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "เว็บไซต์ตัวอย่าง Login System",
  description: "โปรเจกต์ตัวอย่าง Next.js + MongoDB + NextAuth (วิชาโปรเจกต์ ปวช.)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>
        <Providers>
          <Navbar />
          <main className="main-container">{children}</main>
        </Providers>
      </body>
    </html>
  );
}