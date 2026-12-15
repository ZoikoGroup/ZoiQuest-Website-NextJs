import type { Metadata } from "next";
import { Onest } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ZoiQuest",
  description: "Search, AI visibility, and competitive intelligence platform",
  verification: {
    google: "2ZAg2U8rRJ6BNKhdJx1SPfiTNmN607AfM9Exq8wEoSQ",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${onest.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-[#0C2E30]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
