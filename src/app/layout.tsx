import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import { SafariInit } from "@/components/SafariInit";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { SiteChrome } from "@/components/site-chrome";
import { DEFAULT_OG_IMAGE, PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "Highbee | Websites, web apps and mobile apps for founders",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Highbee is a product studio in Lagos, led by Ibrahim Lawal. We design and build the website, the mobile app and the system behind them, from idea to App Store.",
  keywords: [
    "Ibrahim Lawal",
    "Highbee",
    "full-stack developer Nigeria",
    "product studio Lagos",
    "web app development",
    "mobile app development",
    "Expo developer",
    "Next.js developer",
    "Supabase developer",
    "RentRight",
  ],
  authors: [{ name: PERSON_NAME, url: SITE_URL }],
  creator: PERSON_NAME,
  publisher: PERSON_NAME,
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/images/profile-favicon.png",
    apple: "/images/profile-favicon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Highbee",
  },
  openGraph: {
    title: "Highbee | Websites, web apps and mobile apps for founders",
    description:
      "A product studio led by Ibrahim Lawal. Websites, mobile apps and the systems behind them, from idea to App Store.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 1200,
        alt: "Ibrahim Lawal, Highbee",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Highbee | Websites, web apps and mobile apps for founders",
    description:
      "A product studio led by Ibrahim Lawal. Websites, mobile apps and the systems behind them, from idea to App Store.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;try{var t=localStorage.getItem('hb-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}d.setAttribute('data-theme',t);}catch(e){d.setAttribute('data-theme','dark');}})();",
          }}
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <ThemeProvider>
          <SafariInit />
          <SiteChrome />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
