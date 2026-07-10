import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Geist_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000/";
const imageUrl = new URL(`${basePath}/og.png`, siteUrl).toString();

export const metadata: Metadata = {
  title: "Patton — The Velocity of Command",
  description:
    "An immersive, evidence-based field dossier on George S. Patton: his formation, campaigns, command, controversies, and lasting legacy.",
  keywords: [
    "George S. Patton",
    "Third Army",
    "World War II",
    "Battle of the Bulge",
    "military history",
  ],
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
  },
  openGraph: {
    title: "Patton — The Velocity of Command",
    description:
      "The commander, the self-created legend, and the complicated man behind both.",
    type: "website",
    locale: "en_US",
    siteName: "Patton: The Velocity of Command",
    url: siteUrl,
    images: [
      {
        url: imageUrl,
        width: 1200,
        height: 630,
        alt: "Patton: The Velocity of Command",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Patton — The Velocity of Command",
    description:
      "An immersive, evidence-based field dossier on George S. Patton.",
    images: [imageUrl],
  },
};

export const viewport: Viewport = {
  themeColor: "#11130f",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${barlow.variable} ${sourceSerif.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
