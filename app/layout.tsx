import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { portfolioContent } from "@/data/content";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Namritha Diya Lobo | Software Engineer",
  description: portfolioContent.profile.bio,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Namritha Diya Lobo | Software Engineer",
    description: portfolioContent.profile.bio,
    type: "website",
    locale: "en_IN",
    siteName: "nam.sys",
  },
  twitter: {
    card: "summary",
    title: "Namritha Diya Lobo | Software Engineer",
    description: portfolioContent.profile.bio,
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
      className={`${jetbrainsMono.variable} ${spaceGrotesk.variable} dark`}
    >
      <body className="bg-bg text-ink antialiased selection:bg-cyan/20 selection:text-ink">
        {/* Fixed background visual system: dotted grid, subtle scanlines, CRT edge vignette */}
        <div
          aria-hidden="true"
          className="dot-grid-layer fixed inset-0 pointer-events-none z-0"
        />
        <div
          aria-hidden="true"
          className="scanline-layer fixed inset-0 pointer-events-none z-0"
        />
        <div
          aria-hidden="true"
          className="crt-vignette fixed inset-0 pointer-events-none z-0"
        />
        {children}
      </body>
    </html>
  );
}
