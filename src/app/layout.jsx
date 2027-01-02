import { Manrope, Inter, Noto_Nastaliq_Urdu } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import { siteUrl } from "@/lib/settings";
import { business } from "@/data/business";

const manrope = Manrope({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });
const urdu = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-urdu", display: "swap", preload: false });

const title = "Elevator Company in Lahore & Pakistan | Lift Installation & Maintenance | Lahore Elevators";
const description = "Lahore Elevators provides lift and elevator installation, maintenance, repair and modernization in Lahore and across Pakistan. Passenger, home, glass, hospital and goods lifts. Office in Gulberg II, Lahore.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Lahore Elevators" },
  description,
  applicationName: "Lahore Elevators",
  authors: [{ name: "Lahore Elevators", url: siteUrl }],
  creator: "Lahore Elevators",
  publisher: "Lahore Elevators",
  category: "Elevator and lift services",
  keywords: [
    "elevator company in Lahore", "lift company in Lahore", "elevator installation in Lahore", "lift installation in Lahore",
    "elevators in Pakistan", "lift maintenance in Lahore", "home elevators Pakistan", "glass elevators Pakistan",
    "escalator installation Pakistan", "elevator company Gulberg Lahore", "lift repair Lahore", "elevator modernization Lahore",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: business.favicon, sizes: "any" }],
    shortcut: [{ url: business.favicon }],
  },
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    siteName: "Lahore Elevators",
    locale: "en_PK",
    url: "/",
    title,
    description,
    images: [{ url: "/images/images\elevator-company-lahore-hero.webp", width: 1200, height: 800, alt: "Modern glass elevator by Lahore Elevators" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/images\elevator-company-lahore-hero.webp"] },
  other: { "geo.region": "PK-PB", "geo.placename": "Lahore" },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#111418" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Lahore Elevators",
      inLanguage: "en-PK",
      publisher: { "@id": `${siteUrl}/#business` },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#business`,
      name: "Lahore Elevators",
      description,
      url: siteUrl,
      logo: `${siteUrl}${business.logo}`,
      image: `${siteUrl}/images/images\elevator-company-lahore-hero.webp`,
      email: business.email,
      telephone: "+923204016564",
      address: {
        "@type": "PostalAddress",
        streetAddress: business.street,
        addressLocality: business.city,
        addressRegion: business.region,
        addressCountry: business.country,
      },
      hasMap: business.gmbUrl,
      sameAs: [business.gmbUrl],
      areaServed: [{ "@type": "City", name: "Lahore" }, { "@type": "Country", name: "Pakistan" }],
      knowsAbout: ["Elevator installation", "Lift maintenance", "Elevator repair", "Elevator modernization", "Escalators", "Home elevators"],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} ${urdu.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}