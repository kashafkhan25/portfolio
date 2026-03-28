import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kashaf Khan | Frontend Developer",
  description:
    "Building secure, beautiful digital experiences. Frontend Developer specializing in React, Three.js, and modern web technologies.",
  keywords: [
    "frontend developer",
    "react developer",
    "web developer",
    "portfolio",
    "mern stack",
    "kashaf khan",
  ],
  openGraph: {
    title: "Kashaf Khan | Frontend Developer",
    description:
      "Building secure, beautiful digital experiences. Frontend Developer specializing in React, Three.js, and modern web technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}