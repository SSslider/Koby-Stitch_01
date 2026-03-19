import type { Metadata } from "next";
import { Frank_Ruhl_Libre, Assistant } from "next/font/google";
import "./globals.css";

const frankRuhl = Frank_Ruhl_Libre({
  variable: "--font-frank-ruhl",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "700", "900"],
});

const assistant = Assistant({
  variable: "--font-assistant",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "רפאל | פיסול שיער",
  description: "סטודיו לפיסול שיער באווירה קולנועית, אוט-קוטור ויוקרה. דיוק, צורה ונוכחות.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${frankRuhl.variable} ${assistant.variable} scroll-smooth dark`}>
      <body className="min-h-screen flex flex-col selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
