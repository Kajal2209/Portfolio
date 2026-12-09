import { Unbounded, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl, defaultTitle, pageMetadata } from "@/lib/seo";
import { profile } from "@/lib/data";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const display = Unbounded({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
  variable: "--font-display",
});
const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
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
    "AI Product Manager",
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
