import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { SITE_CONFIG } from "@/data/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0868E8",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  ...(SITE_CONFIG.hasConfiguredUrl
    ? {
        metadataBase: new URL(SITE_CONFIG.url),
        alternates: { canonical: SITE_CONFIG.url },
      }
    : {}),
  title: {
    default: "Praman Infotech — Turning Ideas Into Digital Experiences",
    template: "%s | Praman Infotech",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Praman Infotech",
    "Website Development",
    "Web Application Development",
    "UI/UX Design",
    "Digital Marketing",
    "SEO Optimization",
    "IT Solutions",
  ],
  authors: [{ name: "Praman Infotech" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    ...(SITE_CONFIG.hasConfiguredUrl ? { url: SITE_CONFIG.url } : {}),
    siteName: "Praman Infotech",
    title: "Praman Infotech — Turning Ideas Into Digital Experiences",
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Praman Infotech — Turning Ideas Into Digital Experiences",
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="flex min-h-screen flex-col bg-white text-[#101A40] antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-[#0868E8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
