import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Ranklet",
  description: "Tunable, auditable recommendation rankings for small platforms.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <nav className="w-full flex justify-center py-4 border-b mb-8">
          <a href="/" className="mx-4 font-semibold">Home</a>
          <a href="/ranking" className="mx-4 font-semibold">Ranking Editor</a>
        </nav>
        {children}
      </body>
    </html>
  );
}
