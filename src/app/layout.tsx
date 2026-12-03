import type { Metadata } from "next";
import "./globals.css";
import { Geist, JetBrains_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { GoogleMeasurement } from "@/components/analytics/google-measurement";
import { siteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pacific AI Tech - Portland AI Consultant & AI Solutions",
    template: "%s | Pacific AI Tech",
  },
  applicationName: "Pacific AI Tech",
  authors: [{ name: "Pacific AI Tech", url: siteUrl }],
  creator: "Pacific AI Tech",
  publisher: "Pacific AI Tech",
  icons: {
    icon: [
      {
        url: "/pacific-ai-tech/img/logo-pine-icon.png",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/pacific-ai-tech/img/logo-pine-icon.png",
        type: "image/png",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        "font-sans",
        geist.variable,
        jetbrainsMono.variable,
        newsreader.variable
      )}
    >
      <body>
        {children}
        <Analytics />
        <GoogleMeasurement />
      </body>
    </html>
  );
}
