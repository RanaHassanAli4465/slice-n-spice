import type { Metadata, Viewport } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import Loader from "./components/Loader";
import AOSInit from "./components/AOSInit";
import { AppProvider } from "./components/AppProvider";
import FloatingButtons from "./components/FloatingButtons";
import { site } from "./data/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://slicenspice.example.com"),
  title: {
    default: `${site.name} — Restaurant in Rahim Yar Khan | BBQ, Burgers & Chai`,
    template: `%s | ${site.name}`,
  },
  description:
    "Slice n' Spice is a premium restaurant in Rahim Yar Khan serving delicious BBQ, fresh burgers, doodh patti & more. Dine-in available daily from 5 PM. Rated 4.8 by 20+ happy guests.",
  keywords: [
    "Slice n' Spice",
    "restaurant Rahim Yar Khan",
    "BBQ Rahim Yar Khan",
    "burger Rahim Yar Khan",
    "chai",
    "doodh patti",
    "family restaurant",
    "dine in",
    "Jamia Islamia Road",
  ],
  applicationName: site.name,
  category: "Restaurant",
  authors: [{ name: "Slice n' Spice" }],
  creator: "Slice n' Spice",
  publisher: "Slice n' Spice",
  formatDetection: { telephone: true, address: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "/",
    siteName: site.name,
    title: `${site.name} — Fresh • Delicious • Memorable`,
    description:
      "Premium restaurant in Rahim Yar Khan. Delicious BBQ, fresh burgers, chai & a great vibe. Open daily from 5 PM.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=75&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Slice n' Spice restaurant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Restaurant in Rahim Yar Khan`,
    description:
      "Delicious BBQ, fresh burgers & chai. Open daily from 5 PM. Dine-in available.",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=75&auto=format&fit=crop",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D0D0D",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  image:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=75&auto=format&fit=crop",
  servesCuisine: ["BBQ", "Burgers", "Fast Food", "Beverages", "Desserts"],
  priceRange: "Rs 150 - Rs 4500",
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "C8FM+246, Jamia Islamia Road",
    addressLocality: "Rahim Yar Khan",
    addressCountry: "PK",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    bestRating: "5",
    reviewCount: "20",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "17:00",
      closes: "23:59",
    },
  ],
  acceptsReservations: "True",
  hasMenu: "https://slicenspice.example.com/#menu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="flex min-h-full flex-col bg-ink">
        <Loader />
        <AOSInit />
        <AppProvider>
          {children}
          <FloatingButtons />
        </AppProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
