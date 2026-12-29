import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "@/styles/globals.css";
import { SITE } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import BackToTop from "@/components/BackToTop";
import MobileFloatingDownload from "@/components/MobileFloatingDownload";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Dhongi Live - Live video, voice rooms and friends",
  description: "Go live, join voice and video party rooms, chat and send gifts. Dhongi Live is free on Google Play for Android. For adults aged 18 and over.",
  authors: [{ name: SITE.developer }],
  openGraph: {
    title: "Dhongi Live",
    description: "Live video, voice rooms, chat and gifts. Free on Google Play.",
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: "/og.jpg", width: 1024, height: 500, alt: "Dhongi Live" }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Dhongi Live", description: "Live video, voice rooms, chat and gifts.", images: ["/og.jpg"] },
  robots: { index: true, follow: true },
  icons: { icon: "/logo.png", shortcut: "/logo.png", apple: "/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className="antialiased bg-[#120C2C] text-white selection:bg-[#FF2E79] selection:text-white">

        <Navbar />
        <main className="relative z-10 min-h-screen">{children}</main>
        <Footer />
        <BackToTop />
        <MobileFloatingDownload />
      </body>
    </html>
  );
}
