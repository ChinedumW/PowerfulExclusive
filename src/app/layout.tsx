import type { Metadata } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Powerful Exclusive | Luxury Fashion",
    template: "%s | Powerful Exclusive",
  },
  description:
    "Discover the pinnacle of luxury fashion. Curated collections from Africa's finest designers and global luxury houses. Exclusive pieces for the discerning few.",
  keywords: [
    "luxury fashion",
    "Nigerian fashion",
    "African luxury",
    "exclusive clothing",
    "designer fashion",
    "luxury boutique",
  ],
  authors: [{ name: "Powerful Exclusive" }],
  creator: "Powerful Exclusive",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://powerfulexclusive.com",
    siteName: "Powerful Exclusive",
    title: "Powerful Exclusive | Luxury Fashion",
    description: "Discover the pinnacle of luxury fashion.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Powerful Exclusive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Powerful Exclusive | Luxury Fashion",
    description: "Discover the pinnacle of luxury fashion.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${playfair.variable} ${cormorant.variable}`}
    >
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
