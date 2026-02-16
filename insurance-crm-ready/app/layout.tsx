import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CRM לסוכני ביטוח",
  description: "CRM פשוט ויפה לסוכני ביטוח",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
