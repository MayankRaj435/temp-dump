import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "USC · U4 — Modern craft. Timeless grace.",
    template: "%s | USC · U4",
  },
  description:
    "USC U4 is a boutique brand blending contemporary design with Indo-chic heritage — peacock elegance, paisley detail, timeless grace.",
  openGraph: {
    title: "USC · U4",
    description: "Modern craft. Timeless grace.",
    images: ["/brand/logo.jpeg"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/logo.jpeg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} antialiased`}
    >
      <body
        className="min-h-screen bg-cream text-ink"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
