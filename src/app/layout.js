import { Fraunces, Archivo, Space_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
  variable: "--font-display",
});
const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
  variable: "--font-mono",
});

export const metadata = {
  metadataBase: new URL("https://kajalpaliwal.example"),
  title: "Kajal Paliwal — Product Manager · AI Product",
  description:
    "Kajal Paliwal — Product Manager building AI-powered B2B SaaS. Discovery to launch, data-informed, engineering-fluent. 32% activation lift · 40% drop-off eliminated · 60% less auth friction.",
  keywords: ["Product Manager", "AI Product", "B2B SaaS", "Kajal Paliwal", "Portfolio"],
  openGraph: {
    title: "Kajal Paliwal — Product Manager · AI Product",
    description: "Product Manager building AI-powered B2B SaaS. Outcomes, not output.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${archivo.variable} ${spaceMono.variable}`}>
      <body>
        <SmoothScroll />
        <Cursor />
        <ScrollProgress />
        <div className="grain" aria-hidden="true" />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
