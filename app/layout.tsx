import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/app/components/LanguageProvider";
import LayoutWrapper from "@/app/components/LayoutWrapper";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Base URL for resolving Open Graph and Twitter images
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Somaliland National Museum | Matxafka Qaranka Somaliland",
  description:
    "Preserving and showcasing the rich cultural heritage of Somaliland. Visit our museum in Hargeisa to explore our collections of archaeology, ethnography, and history.",
  keywords:
    "Somaliland, Museum, Hargeisa, Cultural Heritage, Archaeology, History, Somali culture, East Africa",
  openGraph: {
    title: "Somaliland National Museum",
    description: "Discover the treasures of Somaliland's history and culture.",
    type: "website",
    locale: "en",
    url: siteUrl,
    siteName: "Somaliland National Museum",
    images: [
      {
        url: "/favicon_icons/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Somaliland National Museum Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Somaliland National Museum",
    description:
      "Preserving Somaliland's cultural heritage for future generations.",
    images: ["/favicon_icons/android-chrome-512x512.png"],
  },
  robots: "index, follow",
  icons: {
    icon: [
      { url: "/favicon_icons/favicon.ico", sizes: "any" },
      {
        url: "/favicon_icons/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon_icons/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/favicon_icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/manifest.json",
};

// Separate viewport export (Next.js 14+ requirement)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased`}
      >
        <LanguageProvider>
          {/* 
            ✅ Responsive padding to avoid overlap with fixed header.
            - Mobile (default): pt-16 (4rem / 64px) – less whitespace on small screens
            - Tablet (md): pt-20 (5rem / 80px)
            - Desktop (lg): pt-20 (5rem) – matches your original desktop preference
            - You can also keep md:pt-24 if you prefer, but I set it to pt-20 for consistency with lg.
          */}
          <main className="pt-16 md:pt-20 lg:pt-20">
            <LayoutWrapper>{children}</LayoutWrapper>
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}