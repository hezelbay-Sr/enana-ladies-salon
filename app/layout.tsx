import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Enana Ladies Salon — Dubai",
  description:
    "Hair, nail, face, and spa treatments at Enana Ladies Salon, Dubai. Book your appointment online in under a minute.",
  keywords: "ladies salon Dubai, haircut, nail care, facial, spa, threading, manicure, pedicure",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
