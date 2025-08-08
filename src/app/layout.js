import "./globals.css";

export const metadata = {
  title: {
    default: "Momentis - Undangan Elegan & Kreatif",
    template: "%s | Momentis",
  },
  description:
    "Ciptakan undangan impian Anda dengan desain elegan dan kreatif. Layanan undangan pernikahan, ulang tahun, dan acara spesial lainnya.",
  keywords: [
    "undangan pernikahan",
    "undangan digital",
    "undangan elegant",
    "wedding invitation",
    "invitation design",
    "momentis",
  ],
  authors: [{ name: "Momentis Team" }],
  creator: "Momentis",
  publisher: "Momentis",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://momentis.vercel.app"
  ),
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://momentis.vercel.app",
    title: "Momentis - Undangan Elegan & Kreatif",
    description:
      "Ciptakan undangan impian Anda dengan desain elegan dan kreatif. Layanan undangan pernikahan, ulang tahun, dan acara spesial lainnya.",
    siteName: "Momentis",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Momentis - Undangan Elegan & Kreatif",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Momentis - Undangan Elegan & Kreatif",
    description:
      "Ciptakan undangan impian Anda dengan desain elegan dan kreatif.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
  category: "business",
  classification: "Invitation Design Services",
  referrer: "origin-when-cross-origin",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        {/* Preload critical resources */}
        <link
          rel="preload"
          href="/fonts/inter-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Manifest */}
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="antialiased min-h-screen bg-white text-gray-900">
        {children}
        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Momentis",
              description:
                "Layanan undangan elegan dan kreatif untuk pernikahan dan acara spesial",
              url:
                process.env.NEXT_PUBLIC_SITE_URL ||
                "https://momentis.vercel.app",
              telephone: "+62-XXX-XXXX-XXXX",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Jakarta",
                addressCountry: "ID",
              },
              openingHours: "Mo-Fr 09:00-17:00",
              sameAs: [
                "https://facebook.com/momentis",
                "https://instagram.com/momentis",
                "https://twitter.com/momentis",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
