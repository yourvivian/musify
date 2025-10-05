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
  title: "Musify — AI Music Blueprint Studio",
  description:
    "Blend your ideas with Gemini to generate immersive music concepts, playlists, and stage-ready visuals in seconds.",
  openGraph: {
    title: "Musify — AI Music Blueprint Studio",
    description:
      "Blend your ideas with Gemini to generate immersive music concepts, playlists, and stage-ready visuals in seconds.",
    url: "https://musify.local",
    siteName: "Musify",
  },
  twitter: {
    card: "summary_large_image",
    title: "Musify — AI Music Blueprint Studio",
    description:
      "Bring a vibe, leave with a Gemini-crafted creative deck for your next music experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
