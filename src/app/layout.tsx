import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import BackgroundSlideshow from "@/components/features/BackgroundSlideshow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wataru Okada - Official Website",
  description: "Official Website of Wataru Okada",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <NextTopLoader />
      <body className="antialiased flex flex-col min-h-screen">
        <BackgroundSlideshow />
        <main className="flex-1 pt-16">{children}</main>
      </body>
    </html>
  );
}
