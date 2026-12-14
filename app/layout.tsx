import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "miniminiapp",
  description: "Vercel 자동 배포로 운영되는 미니 앱",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
