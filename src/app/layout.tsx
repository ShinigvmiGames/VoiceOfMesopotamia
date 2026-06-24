import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/language-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { brandLogoPath, brandLogoSrc } from "@/lib/brand";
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
  metadataBase: new URL("http://localhost:3000"),
  title: "Voice of Mesopotamia",
  description:
    "Professionelle Demo einer Plattform für Vernetzung, Organisationen und Zusammenarbeit der assyrisch/chaldäisch/aramäischen Community.",
  icons: {
    icon: brandLogoSrc,
    shortcut: brandLogoSrc,
    apple: brandLogoSrc,
  },
  openGraph: {
    title: "Voice of Mesopotamia",
    description:
      "Professionelle Plattform-Demo für globale Community-Infrastruktur.",
    images: [brandLogoPath],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="de"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
