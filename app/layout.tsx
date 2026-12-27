import type { Metadata } from "next";
import { Barlow, Sofia_Sans_Extra_Condensed } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import { portfolioContent } from "../lib/portfolio-content";

const sofia = Sofia_Sans_Extra_Condensed({
  variable: "--font-sofia",
  weight: ["200", "400"],
  subsets: ["latin"],
});

const barlow = Barlow({
  variable: "--font-barlow",
  weight: ["300", "400"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${portfolioContent.profile.name} | Portfolio`,
  description: portfolioContent.profile.bio,
  icons: {
    icon: "/favicon-32x32.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sofia.variable} ${barlow.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        {children}
      </body>
    </html>
  );
}
