import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

// Fonts come from npm packages pinned in the lockfile, so a build never fetches them from the internet.
const fraunces = localFont({
  src: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "100 900",
  display: "swap",
});
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Project Aotearoa — Landscape Photography of New Zealand",
    template: "%s — Project Aotearoa",
  },
  description: "A photographic journey through Aotearoa New Zealand — native forests, mountains, and mist, captured in stillness.",
  metadataBase: new URL("https://projectaotearoa.com"),
  openGraph: { type: "website", siteName: "Project Aotearoa" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <SmoothScrollProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
