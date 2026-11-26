import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const sans = Plus_Jakarta_Sans({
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
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
