import type { Metadata, Viewport } from "next";
import { Courier_Prime, Playfair_Display, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const courier = Courier_Prime({
  variable: "--font-typewriter",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000/";
const imageUrl = new URL(`${basePath}/og.png`, siteUrl).toString();

export const metadata: Metadata = {
  title: "Patton — The Complete Life",
  description:
    "The complete, evidence-based life of George S. Patton: family, formation, private beliefs, writings, wars, command, controversies, death, and afterlife.",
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
    title: "Patton — The Complete Life",
    description:
      "Sixty years. Two world wars. The commander, the self-created legend, and the private man behind both.",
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
    title: "Patton — The Complete Life",
    description:
      "An immersive, evidence-based documentary spanning George S. Patton’s whole life.",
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
      <body className={`${playfair.variable} ${sourceSerif.variable} ${courier.variable}`}>
        {children}
      </body>
    </html>
  );
}
