import { Familjen_Grotesk, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const display = Familjen_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});
const body = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata = {
  metadataBase: new URL("https://kajalpaliwal.example"),
  title: "Kajal Paliwal — Product Manager, AI products",
  description:
    "Kajal Paliwal is a Product Manager building AI products in B2B SaaS. See the work, the evidence, and how she defines what good looks like.",
  keywords: ["AI Product Manager", "Product Manager", "B2B SaaS", "Kajal Paliwal", "Portfolio"],
  openGraph: {
    title: "Kajal Paliwal — Product Manager, AI products",
    description: "AI product work, with the evidence linked.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
