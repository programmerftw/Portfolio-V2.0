import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile } from "@/lib/portfolio";
import "./globals.css";

const pangram = localFont({
  src: [
    { path: "../public/fonts/pangram-regular.woff2", weight: "400" },
    { path: "../public/fonts/pangram-semibold.woff2", weight: "600" },
    { path: "../public/fonts/pangram-extrabold.woff2", weight: "800" },
  ],
  variable: "--font-pangram",
  display: "swap",
});

const compact = localFont({
  src: [
    { path: "../public/fonts/pangram-compact-regular.woff2", weight: "400" },
    { path: "../public/fonts/pangram-compact-bold.woff2", weight: "700" },
  ],
  variable: "--font-compact",
  display: "swap",
});

const description =
  "I'm Ujjwal Balaji, a full-stack developer and AI/ML enthusiast in New Delhi, India. Explore my projects, experience, and things I'm learning.";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ujjwal Balaji — Developer & Curious Human",
  description,
  keywords: [
    "Ujjwal Balaji",
    "programmerftw",
    "full-stack developer",
    "AI",
    "machine learning",
    "React",
    "Next.js",
    "portfolio",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Ujjwal Balaji — Developer & Curious Human",
    description,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@UjjwalCodes",
    title: "Ujjwal Balaji",
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f0e7" },
    { media: "(prefers-color-scheme: dark)", color: "#142421" },
  ],
};

// Apply the saved theme before paint. Storage can be unavailable in private browsers.
const themeScript = `try { var t = localStorage.getItem('ujjwal-theme'); document.documentElement.dataset.theme = t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch(e) { document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${pangram.variable} ${compact.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
