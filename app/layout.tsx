import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://tayzar-sulae.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dr.  Go Lian Mung Aung & Dr. Gaelle Sui Hnem Iang",
  description: "Dr.  Go Lian Mung Aung & Dr. Gaelle Sui Hnem Iang",
  openGraph: {
    title: "Dr.  Go Lian Mung Aung & Dr. Gaelle Sui Hnem Iang",
    description: "Dr.  Go Lian Mung Aung & Dr. Gaelle Sui Hnem Iang",
    url: siteUrl,
    siteName: "Dr.  Go Lian Mung Aung & Dr. Gaelle Sui Hnem Iang",
    images: [
      {
        url: `${siteUrl}/og-image.jpg?v=5`,
        secureUrl: `${siteUrl}/og-image.jpg?v=5`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Dr.  Go Lian Mung Aung & Dr. Gaelle Sui Hnem Iang",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr.  Go Lian Mung Aung & Dr. Gaelle Sui Hnem Iang",
    description: "Dr.  Go Lian Mung Aung & Dr. Gaelle    Sui Hnem Iang",
    images: [`${siteUrl}/og-image.jpg?v=5`],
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