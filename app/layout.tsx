import type { Metadata } from "next";
import localFont from "next/font/local";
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

export const metadata: Metadata = {
  title: "codify Academy",
  description:
    "Discover a world of knowledge with engaging courses and expert instruction.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`
        h-full
        antialiased
        ${poppins.variable} ${aribau.variable}
      `}
    >
      <body
        className="
          flex flex-col
          min-h-full
          font-sans
        "
      >
        {children}
      </body>
    </html>
  );
}
