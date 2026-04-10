import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakartaDisplay = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const jakartaBody = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Beacon IQ — Intelligent Technology for a Smarter Enterprise",
  description:
    "Beacon IQ by Thrive Global develops AI-driven software, intelligent hardware, and integrated smart solutions empowering businesses to make faster, data-driven decisions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakartaDisplay.variable} ${jakartaBody.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
