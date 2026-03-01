import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SortBloom — Zen Block Puzzle Game",
  description: "Sort colorful blocks and grow a peaceful zen garden. Free relaxing puzzle game for Android. Download SortBloom today.",
  openGraph: {
    title: "SortBloom — Zen Block Puzzle Game",
    description: "Sort colorful blocks and grow a peaceful zen garden. Free relaxing puzzle game for Android.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SortBloom — Zen Block Puzzle Game",
    description: "Sort colorful blocks and grow a peaceful zen garden. Free relaxing puzzle game for Android.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "SortBloom",
  "alternateName": "SortBloom: Zen Block Puzzle",
  "applicationCategory": "GameApplication",
  "applicationSubCategory": "Puzzle",
  "operatingSystem": "Android",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "author": {
    "@type": "Organization",
    "name": "Go7Studio",
    "url": "https://go7studio.com"
  },
  "url": "https://sortbloom.com",
  "sameAs": [
    "https://go7studio.com/games/sortbloom"
  ],
  "downloadUrl": "https://play.google.com/store/apps/details?id=com.go7studio.stakd",
  "description": "Sort colorful blocks and grow a peaceful zen garden. A relaxing block-sorting puzzle game with 25 ranks, 48 achievements, and a garden that grows as you play.",
  "keywords": "zen puzzle, block sort, color sort, relaxing game, zen garden, puzzle game, brain teaser, casual game"
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Go7Studio",
  "url": "https://go7studio.com",
  "logo": "https://go7studio.com/images/branding/go7studio-logo-square.png",
  "sameAs": [
    "https://twitter.com/sortbloom",
    "https://twitter.com/Go7Studio",
    "https://sortbloom.com"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <link rel="canonical" href="https://sortbloom.com" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
