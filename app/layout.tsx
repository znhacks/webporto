import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ordikurniawan.is-a.dev"),
  title: "Ordi Kurniawan — Full-Stack & Game Engineer",
  description:
    "Portfolio of Ordi Kurniawan (Jordy): Full-Stack Developer specializing in Flutter mobile apps, Next.js web applications, Supabase cloud backends, and indie game development.",
  openGraph: {
    title: "Ordi Kurniawan — Full-Stack & Game Engineer",
    description:
      "Portfolio of Ordi Kurniawan (Jordy): Full-Stack Developer specializing in Flutter, Next.js, Supabase, and indie game development.",
    url: "https://ordikurniawan.is-a.dev",
    siteName: "Ordi Kurniawan",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/icon.png" },
      { url: "/logo.png" }
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

import AppWrapper from "./components/AppWrapper";
import SpatialBackground from "./components/SpatialBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${plusJakarta.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-void text-titanium-50 antialiased">
        <SpatialBackground />
        <AppWrapper>
          {children}
        </AppWrapper>
        <div aria-hidden className="noise-overlay" />
      </body>
    </html>
  );
}
