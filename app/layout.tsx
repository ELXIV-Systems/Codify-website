import type { Metadata } from "next";
import localFont from "next/font/local";

import { Analytics } from "@vercel/analytics/next";

import "./globals.css";

const poppins = localFont({
  src: [
    {
      path: "../public/fonts/Poppins-Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/Poppins-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Poppins-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Poppins-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Poppins-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/Poppins-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/Poppins-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-poppins",
  display: "swap",
});

const aribau = localFont({
  src: [
    {
      path: "../public/fonts/AribauRoundedTrial-Thin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/AribauRoundedTrial-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/AribauRoundedTrial-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/AribauRoundedTrial-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/AribauRoundedTrial-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/AribauRoundedTrial-Black.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-aribau",
  display: "swap",
});

const SITE_URL = "https://codify-website.vercel.app";
const TITLE = "CODiFY | GSAP Concept Website";
const DESCRIPTION =
  "A concept website for a fictional tech academy, built with Next.js, TypeScript, Tailwind CSS and GSAP scroll animations.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "CODiFY",
    type: "website",
    images: [
      {
        url: "/images/Codify-Website.jpg",
        width: 1920,
        height: 878,
        alt: "CODiFY website home page",
      },
    ],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const styles = {
  html: `h-full antialiased ${poppins.variable} ${aribau.variable}`,
  body: "flex flex-col min-h-full font-sans",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={styles.html}>
      <body className={styles.body}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}