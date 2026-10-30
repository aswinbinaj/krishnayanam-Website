import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Noto_Serif_Malayalam, Anek_Malayalam } from "next/font/google";
import { AppProviders } from "@/components/layout/AppProviders";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSerifMalayalam = Noto_Serif_Malayalam({
  weight: ["400", "500", "600", "700"],
  subsets: ["malayalam", "latin"],
  variable: "--font-noto-malayalam",
  display: "swap",
});

const anekMalayalam = Anek_Malayalam({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["malayalam", "latin"],
  variable: "--font-anek-malayalam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://krishnayanam.org"),
  title: "കൃഷ്ണായനം | Krishnayanam - Spiritual & Charity Organisation Kollam",
  description: "കൃഷ്ണായനം ആത്മീയ ചാരിറ്റബിൾ ട്രസ്റ്റ്, കൊല്ലം, കേരളം. സമഗ്ര ആത്മീയ-സാംസ്കാരിക-സാമൂഹിക പ്രവർത്തനങ്ങൾ. Founded 2012, Registered 2015.",
  keywords: ["Krishnayanam", "കൃഷ്ണായനം", "Kollam", "Kerala", "Spiritual", "Charity", "Panchamahayagam", "Mathaatheetha Aathmeeya Sansthan"],
  authors: [{ name: "Krishnayanam" }],
  openGraph: {
    title: "കൃഷ്ണായനം | Krishnayanam - Spiritual & Charity Organisation Kollam",
    description: "Spiritual and charity organisation based in Kollam, Kerala. Panchamahayagam, Annadanam, Medical Camps, Cultural and Spiritual initiatives.",
    url: "https://krishnayanam.org",
    siteName: "Krishnayanam",
    images: [
      {
        url: "/assets/logo.png",
        width: 512,
        height: 512,
        alt: "Krishnayanam Mandala Logo",
      },
    ],
    locale: "ml_IN",
    type: "website",
  },
  icons: {
    icon: "/assets/logo.svg",
    apple: "/assets/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ml"
      suppressHydrationWarning
      className={`dark ${cormorant.variable} ${inter.variable} ${notoSerifMalayalam.variable} ${anekMalayalam.variable}`}
      data-theme="dark"
      style={{ colorScheme: "dark" }}
    >
      <body className="font-body min-h-screen bg-[#111210] text-[#F6F4EE] antialiased selection:bg-[#F4B400]/25 selection:text-[#F4B400]">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
