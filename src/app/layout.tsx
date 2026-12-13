import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { SmoothScroll } from "@/components/SmoothScroll";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Air Studios Rental Space | Photography & Podcast Studio in Salem",
    template: "%s | Air Studios Rental Space",
  },
  description:
    "Explore Air Studios Rental Space in Maravaneri, Salem. Discover creative backdrops, studio props and podcast setups for photography, content creation and professional shoots.",
  openGraph: {
    title: "Air Studios Rental Space | Photography & Podcast Studio in Salem",
    description:
      "Explore Air Studios Rental Space in Maravaneri, Salem. Discover creative backdrops, studio props and podcast setups for photography, content creation and professional shoots.",
    type: "website",
    locale: "en_IN",
    siteName: "Air Studios Rental Space",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSans.variable} ${spaceMono.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-[#1C1C1C] font-sans text-[#F5F5F5]">
        <SmoothScroll />
        <Navbar />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
