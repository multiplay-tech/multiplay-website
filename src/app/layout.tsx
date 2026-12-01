import type { Metadata, Viewport } from "next";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/700-italic.css";
import "@fontsource/barlow-condensed/800-italic.css";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { EnquiryProvider } from "@/components/EnquiryProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnquiryToast } from "@/components/EnquiryToast";
import { MotionRoot } from "@/components/MotionRoot";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Playground, Outdoor Gym & Recreational Equipment`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    images: [{ url: "/images/brand/logo-cover.jpeg", width: 1280, height: 468 }],
  },
};

export const viewport: Viewport = { themeColor: "#0B0B0D" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionRoot>
          <EnquiryProvider>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2">
              Skip to content
            </a>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <EnquiryToast />
          </EnquiryProvider>
        </MotionRoot>
      </body>
    </html>
  );
}
