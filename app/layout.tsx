"use client";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Metadata } from "./Metadata";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const queryClient = new QueryClient();

  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
        <Metadata
          title="Pixelated Princesses of Chaos"
          description="Reviewing everything under the sun as we have fun"
        />
        <Analytics />
      </body>
    </html>
  );
}
