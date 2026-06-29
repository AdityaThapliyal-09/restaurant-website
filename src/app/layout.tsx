import type { Metadata } from "next";
import Script from "next/script";
import { playfairDisplay, inter } from "@/lib/fonts";
import { ThemeProvider } from "@/components/providers/theme-provider";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import BackToTop from "@/components/shared/back-to-top";
import LoadingScreen from "@/components/shared/loading-screen";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aurum.nyc"),
  title: {
    default: "AURUM | Michelin-Starred Fine Dining in Manhattan",
    template: "%s | AURUM",
  },
  description:
    "Experience extraordinary fine dining at AURUM, a Michelin-starred restaurant in Manhattan. Chef Laurent Dubois crafts seasonal tasting menus with the world's finest ingredients.",
  keywords: [
    "fine dining",
    "Michelin star",
    "Manhattan restaurant",
    "luxury dining",
    "tasting menu",
    "New York restaurant",
    "Chef Laurent Dubois",
    "AURUM",
  ],
  authors: [{ name: "AURUM Restaurant" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aurum.nyc",
    siteName: "AURUM",
    title: "AURUM | Michelin-Starred Fine Dining in Manhattan",
    description:
      "Experience extraordinary fine dining at AURUM. Chef Laurent Dubois crafts seasonal tasting menus with the world's finest ingredients.",
    images: [
      {
        url: "/images/hero-dish.jpg",
        width: 1200,
        height: 630,
        alt: "AURUM Fine Dining",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AURUM | Michelin-Starred Fine Dining",
    description:
      "Experience extraordinary fine dining at AURUM, Manhattan's premier Michelin-starred restaurant.",
    images: ["/images/hero-dish.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "AURUM",
              description:
                "Michelin-starred fine dining restaurant in Manhattan",
              url: "https://aurum.nyc",
              telephone: "+1-212-555-1234",
              email: "reservations@aurum.nyc",
              address: {
                "@type": "PostalAddress",
                streetAddress: "243 West 28th Street",
                addressLocality: "New York",
                addressRegion: "NY",
                postalCode: "10001",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 40.7468,
                longitude: -73.9942,
              },
              priceRange: "$$$$",
              servesCuisine: "Contemporary French",
              starRating: {
                "@type": "Rating",
                ratingValue: "2",
                bestRating: "3",
                author: {
                  "@type": "Organization",
                  name: "Michelin Guide",
                },
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                  ],
                  opens: "17:30",
                  closes: "23:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Saturday", "Sunday"],
                  opens: "11:00",
                  closes: "15:00",
                },
              ],
              image: "/images/hero-dish.jpg",
              acceptsReservations: "True",
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>
          <LoadingScreen />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
