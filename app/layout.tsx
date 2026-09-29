import type { Metadata } from "next";
import { Castoro, Red_Hat_Display } from "next/font/google";
import "./globals.css";
import { COMPANY, FAQS, PRACTICE_AREAS, SITE_URL } from "@/lib/content";

const castoro = Castoro({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-castoro", display: "swap" });
const redhat = Red_Hat_Display({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-redhat", display: "swap" });

const TITLE = "Kestrel Attorneys Inc. | Commercial attorneys in Sandton";
const DESC = "Commercial, property, employment, litigation and family law for Gauteng businesses and families. Fees agreed in writing before work starts. Sandton, Johannesburg.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Kestrel Attorneys Inc." },
  description: DESC,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: TITLE, description: DESC, type: "website", siteName: COMPANY.name, url: SITE_URL, locale: "en_ZA",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: COMPANY.name }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/opengraph-image"] },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${SITE_URL}/#firm`,
    name: COMPANY.name,
    url: SITE_URL,
    logo: `${SITE_URL}/kestrel-logo-stacked.svg`,
    image: `${SITE_URL}/opengraph-image`,
    telephone: "+27115682140",
    email: COMPANY.email,
    priceRange: "R1 500 initial consultation",
    address: { "@type": "PostalAddress", streetAddress: "6th Floor, 21 Fredman Drive", addressLocality: "Sandton", addressRegion: "Gauteng", postalCode: "2196", addressCountry: "ZA" },
    areaServed: { "@type": "State", name: "Gauteng" },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" }],
    knowsAbout: PRACTICE_AREAS.map((p) => p.title),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${castoro.variable} ${redhat.variable}`}>
      <body className="bg-ink font-sans text-paper">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {children}
      </body>
    </html>
  );
}
