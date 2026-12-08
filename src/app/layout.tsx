import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

/** The newsroom's typefaces: Miller Banner for headlines, Geist for text. */
const serif = localFont({
  src: [
    { path: "../fonts/miller-banner/miller-banner-light.otf", weight: "300", style: "normal" },
    { path: "../fonts/miller-banner/miller-banner-regular.otf", weight: "400", style: "normal" },
    { path: "../fonts/miller-banner/miller-banner-semi-bold.otf", weight: "600", style: "normal" },
    { path: "../fonts/miller-banner/miller-banner-bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-miller",
  display: "swap",
});

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description:
    "The Business Board of The Babcock Torch: advertising, sponsored content and the student team that keeps an independent newspaper running.",
  openGraph: { siteName: SITE_NAME, type: "website", url: SITE_URL },
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en" className={`${serif.variable} ${sans.variable}`}>
    <body className="min-h-dvh flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-gold focus:text-ink focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </body>
  </html>
);

export default RootLayout;
