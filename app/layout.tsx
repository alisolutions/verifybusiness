import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "VerifyBusiness.com | International Business Verification",
  description: "Canadian platform for business verification across Africa, Europe, and Asia. Verify partners before you sign.",
  keywords: ["business verification Africa", "due diligence Africa", "KYB Canada", "verify supplier"],
  openGraph: {
    title: "VerifyBusiness.com | International Business Verification",
    description: "Verify Before You Sign. Anywhere.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`} style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}>
      <body className="min-h-screen flex flex-col" style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
