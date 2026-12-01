import type { Metadata, Viewport } from "next";
import { DM_Sans, Poppins } from "next/font/google";
import "./globals.css";
import { EnquiryProvider } from "@/components/EnquiryProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnquiryToast } from "@/components/EnquiryToast";
import { MotionRoot } from "@/components/MotionRoot";
import { site } from "@/data/site";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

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
      <body className={`${dmSans.variable} ${poppins.variable}`}>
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
