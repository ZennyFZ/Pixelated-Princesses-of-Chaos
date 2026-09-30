import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import {
  getSiteUrl,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: {
    default: `${SITE_NAME} | Steam Game Reviews`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: SITE_URL ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Steam Game Reviews`,
    description: SITE_DESCRIPTION,
    ...(SITE_URL
      ? {
          url: SITE_URL,
          images: [
            {
              url: getSiteUrl("/Lilith.jpg"),
              alt: "Lilith from Pixelated Princesses of Chaos",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Steam Game Reviews`,
    description: SITE_DESCRIPTION,
    ...(SITE_URL ? { images: [getSiteUrl("/Lilith.jpg")] } : {}),
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.jpg",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f7efe8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} ${GeistMono.variable}`}>{children}</body>
    </html>
  );
}
