import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "My Production App",
    template: "%s | My Production App",
  },
  description: "Next.js 15 + MySQL 실전 프로젝트",
  openGraph: {
    title: "My Production App",
    description: "Next.js 15 + MySQL 실전 프로젝트",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
