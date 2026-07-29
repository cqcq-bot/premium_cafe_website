import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import "@/styles/globals.css";
import { brand } from "@/config/brand";

const brandColorVariables = Object.fromEntries(Object.entries(brand.theme.colors).map(([name, value]) => [`--brand-${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`, value]));
const themeStyle = {
  ...brandColorVariables,
  "--background": brand.theme.colors.background,
  "--foreground": brand.theme.colors.ink,
  "--primary": brand.theme.colors.inkStrong,
  "--primary-foreground": brand.theme.colors.light,
  "--card": brand.theme.colors.surface,
  "--card-foreground": brand.theme.colors.ink,
  "--secondary": brand.theme.colors.surfaceWarm,
  "--secondary-foreground": brand.theme.colors.ink,
  "--muted": brand.theme.colors.surfaceMuted,
  "--muted-foreground": brand.theme.colors.muted,
  "--accent": brand.theme.colors.accent,
  "--accent-foreground": brand.theme.colors.ink,
  "--border": brand.theme.colors.border,
  "--input": brand.theme.colors.border,
  "--ring": brand.theme.colors.accent,
} as CSSProperties;

export const metadata: Metadata = {
  metadataBase: new URL(brand.seo.siteUrl),
  title: brand.seo.title,
  description: brand.seo.description,
  keywords: [...brand.seo.keywords],
  applicationName: brand.identity.name,
  referrer: "origin-when-cross-origin",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: brand.seo.title,
    description: brand.seo.openGraphDescription,
    siteName: brand.identity.name,
    locale: brand.seo.locale,
    images: [{ url: brand.seo.image.src, width: brand.seo.image.width, height: brand.seo.image.height, alt: brand.seo.image.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: brand.seo.title,
    description: brand.seo.twitterDescription,
    images: [brand.seo.image.src],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: brand.theme.colors.background,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={brand.seo.language} className="h-full antialiased">
      <body style={themeStyle}>{children}</body>
    </html>
  );
}
