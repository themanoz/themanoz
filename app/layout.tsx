import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { loadThemePreference } from "../components/theme-preference";
import { profile } from "../content/profile";
import { siteDescription, siteOrigin, siteTitle } from "../content/site";
import "./globals.css";

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-bold.woff2",
  variable: "--font-plus-jakarta-sans",
  weight: "700",
  display: "swap",
});

const interDisplay = localFont({
  src: "./fonts/inter-display-latin.woff2",
  variable: "--font-inter-display",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: { default: siteTitle, template: `%s · ${profile.name}` },
  description: siteDescription,
  authors: [{ name: profile.name, url: siteOrigin }],
  robots: siteOrigin ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: { url: "/mascots/kamran-favicon.png", type: "image/png", sizes: "64x64" } },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${interDisplay.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loadThemePreference }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
