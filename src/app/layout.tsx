import type { Metadata } from "next";
import { Inter, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const naskh = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--font-naskh" });

export const metadata: Metadata = {
  title: "Bamyan Basketball Federation",
  description: "Official website of the Bamyan Basketball Federation: news, fixtures, teams and sponsorship.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${naskh.variable} flex min-h-screen flex-col font-sans antialiased`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}