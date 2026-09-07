import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Instrument_Serif, Reem_Kufi } from "next/font/google";
import MotionProvider from "@/components/motion/MotionProvider";
import "./globals.css";

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const reemKufi = Reem_Kufi({
  variable: "--font-reem-kufi",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://iedar.sa"),
  title: {
    default: "إيدار — للفكرة دار",
    template: "%s · إيدار",
  },
  description:
    "إيدار للتطوير العقاري. نحوّل الأفكار إلى فضاءات حية تلهم الانتماء، جامعين بين الهوية السعودية الأصيلة والابتكار المستدام.",
  keywords: [
    "إيدار",
    "IEDAR",
    "تطوير عقاري",
    "تصميم معماري",
    "الرياض",
    "الاستدامة",
    "رؤية 2030",
  ],
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: "إيدار",
    title: "إيدار — للفكرة دار",
    description: "نحوّل الأفكار إلى فضاءات حية تلهم الانتماء.",
  },
};

export const viewport: Viewport = {
  themeColor: "#131c19",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${plexArabic.variable} ${reemKufi.variable} ${instrumentSerif.variable} antialiased`}
      >
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
