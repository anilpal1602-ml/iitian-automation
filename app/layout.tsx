import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "../styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "IITIAN Automation | Ai Operational Intelligence",
  description:
    "IITIAN Automation transforms manual processes into intelligent workflows across manufacturing, energy, and startups.",
  openGraph: {
    title: "IITIAN Automation | Ai Operational Intelligence",
    description:
      "Transforming manual processes into intelligent workflows across manufacturing, energy, and startups.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-bg text-text antialiased">
        {children}
      </body>
    </html>
  );
}
