import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { gymConfig } from "@/config/gymConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: gymConfig.seo.title,
  description: gymConfig.seo.description,
  keywords: gymConfig.seo.keywords,
  robots: "index, follow",
  openGraph: {
    title: gymConfig.seo.title,
    description: gymConfig.seo.description,
    type: "website",
    url: "https://originfitnesskanpur.com",
    images: [
      {
        url: gymConfig.hero.bgImage,
        width: 1200,
        height: 630,
        alt: gymConfig.branding.name,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Generate Local SEO Schema Markup (JSON-LD)
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    "name": gymConfig.branding.name,
    "image": gymConfig.hero.bgImage,
    "url": "https://originfitnesskanpur.com",
    "telephone": gymConfig.branding.phone,
    "email": gymConfig.branding.email,
    "priceRange": gymConfig.seo.schema.priceRange,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": gymConfig.branding.address,
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": gymConfig.seo.schema.latitude,
      "longitude": gymConfig.seo.schema.longitude,
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "05:00",
        "closes": "22:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "08:00",
        "closes": "22:00"
      }
    ]
  };

  return (
    <html lang="en" className={`${inter.variable} scroll-smooth overflow-x-hidden`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </head>
      <body className="font-sans bg-background text-foreground min-h-screen flex flex-col antialiased overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
