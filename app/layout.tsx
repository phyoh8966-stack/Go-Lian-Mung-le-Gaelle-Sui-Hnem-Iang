import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://go-lian-mung-le-gaelle-sui-hnem-ian.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Go Lian Mung & Gaelle Sui Hnem Iang",
  description:
    "Kutsih Thlacam Sawmnak · December 29, 2026 · Hakha Baptist Church, Hakha",
  openGraph: {
    title: "Go Lian Mung & Gaelle Sui Hnem Iang",
    description:
      "Kutsih Thlacam Sawmnak · December 29, 2026 · Hakha Baptist Church, Hakha",
    url: siteUrl,
    siteName: "Go Lian Mung & Gaelle Sui Hnem Iang",
    images: [
      {
        url: `${siteUrl}/og-image.jpg?v=6`,
        secureUrl: `${siteUrl}/og-image.jpg?v=6`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Go Lian Mung & Gaelle Sui Hnem Iang",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Go Lian Mung & Gaelle Sui Hnem Iang",
    description:
      "Kutsih Thlacam Sawmnak · December 29, 2026 · Hakha Baptist Church, Hakha",
    images: [`${siteUrl}/og-image.jpg?v=6`],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-amber-100">{children}</body>
    </html>
  );
}
