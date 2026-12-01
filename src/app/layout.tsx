import type { Metadata, Viewport } from "next";
import "@/styles/tokens.css";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { ThemeScript } from "@/components/shell/ThemeScript";
import { AppFrame } from "@/components/shell/AppFrame";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://hbridgeedu.vercel.app"),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  other: { "msvalidate.01": "27A43F90269B982236F650A13736D683" },
  twitter: { card: "summary" },
  title: {
    default: "JLPT N5–N1 Grammar, Kanji & Vocabulary Study | H-Bridge",
    template: "%s | H-Bridge",
  },
  description:
    "H-Bridge is a Japanese-first learning studio: kanji, vocabulary, grammar, reading, listening, and spaced review — designed for real retention.",
  applicationName: "H-Bridge",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#276087" },
    { media: "(prefers-color-scheme: dark)", color: "#080c0e" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={fontVariables}>
        <AppFrame>{children}</AppFrame>
      </body>
    </html>
  );
}
