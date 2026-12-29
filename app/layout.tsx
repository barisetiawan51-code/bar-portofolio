import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "@/components/Navbar";
import { CV_DATA, SITE_URL } from "@/lib/constant";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const SEO_TITLE = `${CV_DATA.name} — ${CV_DATA.title} | Bar. Portofolio`;
const SEO_DESCRIPTION =
  "Portfolio of Imam Bari Setiawan (Bar.), a Data Scientist & Full-Stack Developer specializing in Machine Learning, Generative AI (RAG), Python, Next.js, and TypeScript.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_TITLE,
    template: `%s | ${CV_DATA.name}`,
  },
  description: SEO_DESCRIPTION,
  keywords: [
    "Imam Bari Setiawan",
    "Bar Portofolio",
    "bar-portofolio",
    "Data Scientist",
    "Full-Stack Developer",
    "Machine Learning",
    "Generative AI",
    "RAG",
    "LangChain",
    "Next.js",
    "TypeScript",
    "Python",
    "Tailwind CSS",
    "Universitas Muhammadiyah Purwokerto",
    "Purbalingga",
    "Indonesia",
  ],
  authors: [{ name: CV_DATA.name, url: SITE_URL }],
  creator: CV_DATA.name,
  publisher: CV_DATA.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: SITE_URL,
    siteName: `Bar. Portofolio — ${CV_DATA.name}`,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "googlea17671a15d484bd7",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased marble-bg`}
      >
        <Navbar />
        <div className="relative min-h-screen">
          <main>{children}</main>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
