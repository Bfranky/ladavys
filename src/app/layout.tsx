import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { BUSINESS } from "@/lib/data";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dmsans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Davys Venture | Fresh Eggs, Day-Old Chicks and Poultry in Uyo",
  description:
    "Farm-direct fresh eggs, day-old chicks, live birds, processed chicken, and livestock feed supplied in Uyo, Akwa Ibom State.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    description: metadata.description,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    foundingDate: BUSINESS.founded,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1 Ifa Atai, Big Junction",
      addressLocality: "Uyo",
      addressRegion: "Akwa Ibom State",
      addressCountry: "NG",
    },
  };

  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
