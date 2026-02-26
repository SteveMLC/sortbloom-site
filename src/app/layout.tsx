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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
