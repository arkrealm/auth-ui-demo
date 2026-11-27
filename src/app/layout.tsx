import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/navbar";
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
  title: "ArkRealm Auth Demo",
  description:
    "Reference Next.js frontend for ArkRealm stateful session authentication",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-foreground`}
      >
        <Navbar />
        <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
