import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
