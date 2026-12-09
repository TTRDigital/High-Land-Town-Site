import type { Metadata, Viewport } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { JsonLd } from "@/components/JsonLd";
import { dentistSchema } from "@/lib/schema";
import { practice } from "@/lib/data";
import { siteUrl, isStaging } from "@/lib/site";

const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist", display: "swap", weight: ["300", "400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `Dentist Baltimore, MD | ${practice.name}`, template: `%s | ${practice.name}` },
  description: "Modern, compassionate dental care in Baltimore's Highlandtown neighborhood.",
  applicationName: practice.name,
  robots: isStaging ? { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false } } : { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = { themeColor: "#f7f5ef", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${urbanist.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <MobileBar />
        <JsonLd data={dentistSchema()} />
      </body>
    </html>
  );
}
