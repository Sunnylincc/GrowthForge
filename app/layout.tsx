import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GrowthForge CN | 增长工坊",
  description: "面向中文创作者和中小企业的 AI 增长自动化工具",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
