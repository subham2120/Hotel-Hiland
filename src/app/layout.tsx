import { Suspense } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import FloatingContact from "@/components/layout/FloatingContact";

// Heading Font: Cormorant Garamond
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Body Font: Manrope
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Website Metadata
export const metadata: Metadata = {
  title: {
    default: "Hotel Hiland | Premium Hotel Experience",
    template: "%s | Hotel Hiland",
  },
  description:
    "Experience comfort, elegance and exceptional hospitality at Hotel Hiland.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};



// Root Layout
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="pb-16 md:pb-0">
        <Suspense fallback={null}>
          <Header />
        </Suspense>

        {children}

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <Suspense fallback={null}>
          <MobileBottomNav />
        </Suspense>
        <Suspense fallback={null}>
          <FloatingContact />
        </Suspense>
      </body>
    </html>
  );
}
