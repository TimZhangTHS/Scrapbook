/**
 * ROOT LAYOUT (App Router)
 *
 * In Next.js App Router, layout.tsx wraps every page and persists across
 * client-side navigation. We put providers (theme, sound) here so the
 * whole app can use them. Fonts are loaded via next/font for optimal
 * performance (no layout shift).
 */
import type { Metadata } from "next";
import { Quicksand, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SoundProvider } from "@/components/providers/SoundProvider";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "My Scrapbook — Portfolio",
  description: "A digital scrapbook and portfolio to practice design and web dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${quicksand.variable} ${playfair.variable} font-body min-h-screen`}>
        <ThemeProvider>
          <SoundProvider>
            {children}
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
