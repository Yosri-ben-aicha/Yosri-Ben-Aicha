import { Geist, Geist_Mono } from "next/font/google";

/**
 * Geist + Geist Mono, downloaded at build time and self-hosted by next/font
 * (no request to Google from the visitor's browser).
 */
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const fontVariables = `${geistSans.variable} ${geistMono.variable}`;
