import type { Metadata } from "next";
import Script from "next/script";
import { Toaster } from "react-hot-toast";

import "./globals.css";
import AosProvider from "./components/AosProvider";

export const metadata: Metadata = {
  title:
    "S.R. International School : Best CBSE Board School in Meewa, Mawana (Meerut)",

  description:
    "Looking for an affordable CBSE school near Meewa, Mawana? SRIS offers English-medium, CBSE-affiliated education focused on quality learning. Enquiry Now.",

  keywords: [
    "S.R. International School",
    "SR International School",
    "Best CBSE School in Mawana",
    "Best School in Meewa",
    "CBSE School Meerut",
    "English Medium School",
    "School Admission",
    "CBSE Board School",
  ],

  authors: [
    {
      name: "S.R. International School",
    },
  ],

  openGraph: {
    title:
      "S.R. International School : Best CBSE Board School in Meewa, Mawana (Meerut)",

    description:
      "Looking for an affordable CBSE school near Meewa, Mawana? SRIS offers English-medium, CBSE-affiliated education focused on quality learning. Enquiry Now.",

    url: "http://localhost:3000",

    siteName: "S.R. International School",

    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "S.R. International School Logo",
      },
    ],

    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "S.R. International School : Best CBSE Board School in Meewa, Mawana (Meerut)",

    description:
      "Looking for an affordable CBSE school near Meewa, Mawana? SRIS offers English-medium, CBSE-affiliated education focused on quality learning. Enquiry Now.",

    images: ["/icon.png"],
  },

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "School",
      name: "S.R. International School",
      url: "http://localhost:3000",
      logo: "http://localhost:3000/icon.png",
      description:
        "S.R. International School is a CBSE-affiliated English Medium School in Meewa, Mawana (Meerut).",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Meewa, Mawana",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    }),
  }}
/>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#0f172a",
              color: "#fff",
              borderRadius: "12px",
              padding: "16px",
            },
            success: {
              iconTheme: {
                primary: "#22c55e",
                secondary: "#fff",
              },
            },
            error: {
              iconTheme: {
                primary: "#ef4444",
                secondary: "#fff",
              },
            },
          }}
        />

        <AosProvider>{children}</AosProvider>
      </body>
    </html>
  );
}