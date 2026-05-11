import type { Metadata } from "next";
import "./globals.css";
import IntroController from "@/components/IntroController";

export const metadata: Metadata = {
  title: "Youtori Media - Aerial LED Advertising",
  description: "Premium drone-mounted LED advertising for events and promotions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col">
        <IntroController />
        {children}
      </body>
    </html>
  );
}
