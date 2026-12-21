import localFont from "next/font/local";
import "./globals.css";
import { siteUrl, defaultTitle, pageMetadata } from "@/lib/seo";
import { profile } from "@/lib/data";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

// Self-hosted variable fonts (latin subset), so the build never calls Google Fonts.
const display = localFont({
  src: "../fonts/unbounded-latin-wght-normal.woff2",
  weight: "200 900",
  display: "swap",
  variable: "--font-display",
});
const sans = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-sans",
});
const mono = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  display: "swap",
  // Only used for small labels below the fold; don't compete with the hero's fonts and photo.
  preload: false,
  variable: "--font-mono",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ path: "/" }),
  title: { default: defaultTitle, template: "%s · Kajal Paliwal" },
  applicationName: "Kajal Paliwal",
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    "Kajal Paliwal",
    "AI-native Product Manager",
    "AI Product Manager",
    "LLM product manager",
    "AI agents",
    "Product Manager Bangalore",
    "AI product management",
    "LLM evaluation",
    "Voice AI",
    "AI hiring",
    "SkillBrew.AI",
    "Product Manager portfolio",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: "#21060C",
  colorScheme: "dark light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
