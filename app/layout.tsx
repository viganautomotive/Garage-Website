import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingControls from "@/components/common/FloatingControls";
import { SITE_CONFIG } from "@/constants";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} | Luxury Automotive Service & Performance Studio`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Porsche Service",
    "Mercedes AMG Repair",
    "BMW M Tuning",
    "Carbon Ceramic Brakes",
    "Ceramic Coating",
    "Hunter 3D Wheel Alignment",
    "Engine Overhaul",
    "Exotic Car Repair",
    "ViGan Automotive"
  ],
  authors: [{ name: "ViGan Automotive Engineering" }],
  creator: "ViGan Automotive",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://viganautomotive.com",
    title: `${SITE_CONFIG.name} | Luxury Automotive Care`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "ViGan Automotive Workshop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    creator: "@viganautomotive",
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
  // JSON-LD Structured Data Schema for Google Local Business
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: SITE_CONFIG.name,
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
    telePhone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "742 Motorsport Way",
      addressLocality: "ViGan Performance Park",
      addressRegion: "CA",
      postalCode: "90210",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 34.0736,
      longitude: -118.4004,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:30",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "17:00",
      },
    ],
    priceRange: "$$$$",
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-sky-500 selection:text-slate-950">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingControls />
        </ThemeProvider>
      </body>
    </html>
  );
}
