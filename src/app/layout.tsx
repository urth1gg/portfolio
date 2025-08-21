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
  title: "Djordje Portfolio",
  description: "Showcasing the work and projects of Djordje Jevremovic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`hacker-theme ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="bg-grid-wrapper">
          <div className="bg-grid-layer"></div>
          <div className="bg-grid-fade"></div>
          {children}
        </div>
      </body>
    </html>
  );
}
