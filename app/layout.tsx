import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://www.vmtplus.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "VMT Plus LLC | Box Truck Freight Hauling in Texas",
  description:
    "VMT Plus LLC provides reliable box truck freight hauling across the state of Texas. Direct communication, careful handling, and on-time delivery from a dedicated single-truck operation. Get a free quote today.",
  keywords: [
    "box truck hauling Texas",
    "Texas freight hauling",
    "box truck carrier Texas",
    "VMT Plus LLC",
    "local freight Texas",
    "owner operator box truck",
  ],
  authors: [{ name: "VMT Plus LLC" }],
  openGraph: {
    title: "VMT Plus LLC | Box Truck Freight Hauling in Texas",
    description:
      "Reliable box truck freight hauling across the state of Texas. Direct communication, careful handling, on-time delivery. Get a free quote today.",
    url: siteUrl,
    siteName: "VMT Plus LLC",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VMT Plus LLC | Box Truck Freight Hauling in Texas",
    description:
      "Reliable box truck freight hauling across the state of Texas. Get a free quote today.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
