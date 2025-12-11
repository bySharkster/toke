import type { Metadata, Viewport } from "next";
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
  title: "Toke",
  description:
    "Toke es una app ultrarrápida construida por un ingeniero en automatización y software que prioriza la sencillez y la fiabilidad offline, enfocándose en la tranquilidad personal en lugar de la productividad agresiva.",
  manifest: "/manifest.webmanifest",
};

 
export const viewport: Viewport = {
  themeColor: '#8936FF',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
