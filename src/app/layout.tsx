import type { Metadata } from "next";
import { Cormorant_Garamond, Lato, Red_Hat_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StoreProvider } from "@/components/store-provider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-red-hat-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Morrow & Co. — Quietly Curated Homeware",
  description:
    "Thoughtfully chosen home goods, hand-thrown stoneware, heavy Belgian flax linen, and everyday objects crafted for calm daily rituals.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lato.variable} ${redHatMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased selection:bg-secondary-container selection:text-primary">
        <StoreProvider>
          <SiteHeader />
          <div className="flex-1 flex flex-col">{children}</div>
          <SiteFooter />
        </StoreProvider>
      </body>
    </html>
  );
}
