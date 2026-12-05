import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, JetBrains_Mono } from "next/font/google";
import { AnnouncementBanner } from "@/components/announcement-banner";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { CtaClickTracker } from "@/components/analytics/cta-click-tracker";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { RedesignFooter } from "@/components/redesign/footer";
import { RedesignHeader } from "@/components/redesign/header";
import { ThemeProvider } from "@/components/redesign/theme-provider";
import { isRedesignEnabled } from "@/lib/redesign/flag";
import { siteConfig } from "@/lib/site";
import { Providers } from "./providers";
import "./globals.css";
import "./redesign.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const redesign = isRedesignEnabled();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    images: [{ url: absoluteOgDefault(), width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [absoluteOgDefault()],
  },
  verification: googleSiteVerification
    ? {
        google: googleSiteVerification,
      }
    : undefined,
};

function absoluteOgDefault() {
  return new URL("/og-default.png", siteConfig.url).toString();
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const fontClass = redesign
    ? `${inter.variable} ${jetbrainsMono.variable}`
    : `${geistSans.variable} ${geistMono.variable}`;

  const fontStyle = {
    ["--font-ui" as string]: redesign ? "var(--font-inter)" : "var(--font-geist-sans)",
    ["--font-code" as string]: redesign ? "var(--font-jetbrains)" : "var(--font-geist-mono)",
  } as CSSProperties;

  const shell = (
    <>
      <GoogleAnalytics />
      <CtaClickTracker />
      <AnnouncementBanner />
      {redesign ? <RedesignHeader /> : <Header />}
      <main className="min-h-screen">{children}</main>
      {redesign ? <RedesignFooter /> : <Footer />}
    </>
  );

  return (
    <html
      lang="en"
      data-redesign={redesign ? "true" : "false"}
      data-theme={redesign ? "dark" : undefined}
      className={`${fontClass} h-full antialiased`}
      style={fontStyle}
    >
      <body className="min-h-full bg-background text-foreground">
        {redesign ? (
          <ThemeProvider>
            {/* Query provider stays global until Step 2 scopes it to tracker islands */}
            <Providers>{shell}</Providers>
          </ThemeProvider>
        ) : (
          <Providers>{shell}</Providers>
        )}
      </body>
    </html>
  );
}
