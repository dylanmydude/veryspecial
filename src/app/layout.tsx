import type { Metadata } from "next";
import localFont from "next/font/local";

import { CustomCursor } from "@/components/CustomCursor";

import "./globals.css";

const satoshi = localFont({
  src: "../../public/fonts/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Variable.woff2",
  weight: "300 900",
  style: "normal",
  display: "swap",
  preload: true,
  variable: "--font-satoshi",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://veryspecial.co.za"),
  title: "Veryspecial — Websites and Software",
  description:
    "Veryspecial designs and develops websites and custom software for businesses.",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={satoshi.variable} lang="en">
      <body>
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
