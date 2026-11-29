import type { Metadata, Viewport } from "next";
import "@/styles/tokens.css";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { ThemeScript } from "@/components/shell/ThemeScript";
import { Providers } from "@/components/Providers";
import { AppFrame } from "@/components/shell/AppFrame";

export const metadata: Metadata = {
  title: {
    default: "H-Bridge — Japanese Learning Studio",
    template: "%s · H-Bridge",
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
        <Providers>
          <AppFrame>{children}</AppFrame>
        </Providers>
      </body>
    </html>
  );
}
