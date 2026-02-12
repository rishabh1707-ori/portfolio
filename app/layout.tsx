import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rishabh | Creative Software Maker & Visual Storyteller",
  description: "Portfolio of Rishabh - Video Editor, Web Developer, Photographer, and Software Engineer.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground selection:bg-primary selection:text-primary-foreground`}
      >
        <Navbar />
        <SmoothScroll />
        <CustomCursor />
        <main className="min-h-screen flex flex-col relative z-10 selection:bg-purple-500/30 selection:text-white">
          {children}
        </main>
        <Footer />
        <Toaster position="top-center" richColors theme="dark" />
      </body>
    </html>
  );
}
