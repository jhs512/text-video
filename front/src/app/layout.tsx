import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Text Video",
  description: "텍스트를 입력하면 영상으로 변환하는 서비스",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
