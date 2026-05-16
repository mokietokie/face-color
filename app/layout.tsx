import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "무드톤",
  description: "웹캠으로 찾는 나의 퍼스널 무드 컬러"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
