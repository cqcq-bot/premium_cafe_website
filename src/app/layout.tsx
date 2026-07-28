import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Premium Cafe | Every Cup Tells a Story",
  description: "Small-batch roasted coffee crafted with precision and passion.",
  keywords: ["premium cafe", "specialty coffee", "small-batch coffee", "Kuala Lumpur cafe"],
  applicationName: "Premium Cafe",
  referrer: "origin-when-cross-origin",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title: "Premium Cafe | Every Cup Tells a Story",
    description: "Small-batch roasted coffee crafted with precision and passion.",
    siteName: "Premium Cafe",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Cafe | Every Cup Tells a Story",
    description: "Small-batch roasted coffee crafted with precision and passion.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body>{children}</body>
    </html>
  );
}
