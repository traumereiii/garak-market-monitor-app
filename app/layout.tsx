import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { GNB } from "@/components/gnb";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "가락시장 경매 모니터",
  description: "가락시장 농산물 실시간 경매 시세 모니터링 대시보드",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geistMono.variable} font-sans antialiased`}>
        <GNB />
        <main>{children}</main>
      </body>
    </html>
  );
}
