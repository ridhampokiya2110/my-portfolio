import type { Metadata } from "next";
import "./globals.css";
import "./spectrum.css";
import "./mobile.css";
import "./facets.css";
import "./scenes.css";
import StyledJsxRegistry from "./registry";
import StructuredData from "./components/StructuredData";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor";
import { DESCRIPTION, FULL_NAME, SITE_URL, TITLE } from "./lib/site";

// Fonts (styled via globals.css with Google Fonts import)
const outfit = { variable: "font-outfit" };
const inter = { variable: "font-inter" };
const jetbrainsMono = { variable: "font-mono" };

const OG_IMAGE = {
  url: "/images/ridham-pokiya-og.jpg",
  width: 1200,
  height: 630,
  alt: "Ridham Pokiya, founder of Tesconix Technologies",
  type: "image/jpeg",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${FULL_NAME}`,
  },
  description: DESCRIPTION,
  authors: [{ name: FULL_NAME, url: SITE_URL }],
  creator: FULL_NAME,
  publisher: FULL_NAME,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: SITE_URL,
    siteName: FULL_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
    firstName: "Ridham",
    lastName: "Pokiya",
    username: "ridhampokiya2110",
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },

  appleWebApp: {
    capable: true,
    title: FULL_NAME,
    statusBarStyle: "black-translucent",
  },

  // Set these in Netlify > Site configuration > Environment variables, then redeploy.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport = {
  themeColor: "#050312",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// ─────────────────────────────────────────────────────────────────────────────
// Root Layout
// ─────────────────────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Preconnects for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* DNS prefetch for external links */}
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="dns-prefetch" href="https://linkedin.com" />
        <link rel="dns-prefetch" href="https://dev.to" />
      </head>
      <body>
        <SmoothScroll />
        <CustomCursor />
        {/* JSON-LD entity graph */}
        <StructuredData />
        <StyledJsxRegistry>{children}</StyledJsxRegistry>
      </body>
    </html>
  );
}
