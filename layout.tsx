import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FreeTools Hub - Free Online Tools | Password Generator, Word Counter & More",
  description: "Free online tools platform. Generate passwords, count words, create hashtags, convert text case, and more. 100% free, no registration required.",
  keywords: ["free tools", "password generator", "word counter", "hashtag generator", "online tools", "text tools", "social media tools"],
  authors: [{ name: "FreeTools Hub" }],
  openGraph: {
    title: "FreeTools Hub - Free Online Tools",
    description: "Free online tools platform. Generate passwords, count words, create hashtags and more.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FreeTools Hub",
    description: "Free online tools platform. 100% free, no registration required.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
