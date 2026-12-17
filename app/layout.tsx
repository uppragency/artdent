import type { Metadata } from "next";
import "./globals.css";
import { BookingProvider } from "@/lib/booking-context";
import { BookingModal } from "@/components/BookingModal";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { CookieConsent } from "@/components/CookieConsent";
import { ExitIntentPopup } from "@/components/ExitIntentPopup";
import { AnalyticsListener } from "@/components/AnalyticsListener";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://artdentslobozia.ro";
const ogTitle = "ArtDent Slobozia — Clinică stomatologică: implantologie, ortodonție, estetică dentară";
const ogDescription =
  "Clinică stomatologică în Slobozia, coordonată de Dr. Mihaela Zupcu. Implantologie, ortodonție, estetică dentară și profilaxie, cu plan de tratament clar de la prima consultație.";

export const metadata: Metadata = {
  title: ogTitle,
  description: ogDescription,
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  openGraph: {
    title: ogTitle,
    description: ogDescription,
    url: siteUrl,
    siteName: "ArtDent Slobozia",
    locale: "ro_RO",
    type: "website",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "ArtDent Slobozia — clinică stomatologică" }],
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description: ogDescription,
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-QBR9D8WFZS";
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18129266457";
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ArtDent Slobozia",
    legalName: site.legalName,
    url: site.siteUrl,
    logo: `${site.siteUrl}/images/og-image.jpg`,
    sameAs: [site.facebookUrl, site.instagramUrl],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneHref.replace("tel:", ""),
      contactType: "customer service",
      areaServed: "RO",
      availableLanguage: "Romanian",
    },
  };

  return (
    <html lang="ro">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Schibsted+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono&display=swap"
          rel="stylesheet"
        />
        {gaId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');gtag('config','${adsId}');`,
              }}
            />
          </>
        )}
        {pixelId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`,
            }}
          />
        )}
      </head>
      <body style={{ overflowX: "hidden", paddingBottom: 80 }}>
        <BookingProvider>
          <Header />
          {children}
          <Footer />
          <BookingModal />
          <WhatsAppFloat />
          <MobileStickyBar />
          <CookieConsent />
          <ExitIntentPopup />
          <AnalyticsListener />
          <Analytics />
        </BookingProvider>
      </body>
    </html>
  );
}
