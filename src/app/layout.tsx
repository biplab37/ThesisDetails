import type { Metadata } from "next";
import { EB_Garamond, Geist_Mono } from "next/font/google";
import "./globals.css";

// Fallback web serif only used if Palatino isn't installed on the device
const fallbackSerif = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-fallback-serif",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Thesis: Biplab Mahato",
  description: "Details of thesis by Biplab Mahato",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${serif.variable} ${mono.variable} h-full antialiased`}
      className={`${fallbackSerif.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
