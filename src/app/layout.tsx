import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import FloatingContact from "@/components/layout/FloatingContact";
import StructuredData from "@/components/layout/StructuredData";
import { PageTransition } from "@/components/ui/PageTransition";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Shumanya Properties | Premium Real Estate in Greater Noida",
    template: "%s | Shumanya Properties",
  },
  description:
    "Shumanya Properties offers premium residential and commercial properties in Greater Noida. Expert real estate services near Jewar Airport. Call +91 9990098346.",
  keywords: [
    "real estate greater noida",
    "shumanya properties",
    "jewar airport properties",
    "property near jewar airport",
    "greater noida flats",
    "commercial property greater noida",
  ],
  metadataBase: new URL("https://shumanyaproperties.com"),
  openGraph: {
    title: "Shumanya Properties | Premium Real Estate in Greater Noida",
    description:
      "Premium residential and commercial properties in Greater Noida. Expert real estate services near Jewar Airport.",
    url: "https://shumanyaproperties.com",
    siteName: "Shumanya Properties",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shumanya Properties | Premium Real Estate in Greater Noida",
    description:
      "Premium residential and commercial properties in Greater Noida near Jewar Airport.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StructuredData />
        <Navbar />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <WhatsAppButton />
        <FloatingContact />
      </body>
    </html>
  );
}
