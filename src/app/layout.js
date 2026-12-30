import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import { SITE, SITE_URL } from "@/lib/site";
import { readRuntimeVerification } from "@/lib/verification";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const baseMetadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Craft Lance — Official Website | Digital Agency in Hyderabad",
    template: "%s | The Craft Lance",
  },
  description:
    "The Craft Lance, founded by Videsh Thota, is based in Hyderabad and works with clients internationally. Explore our websites, web applications, AI, automation and digital marketing.",
  applicationName: SITE.name,
  authors: [{ name: SITE.founder.name }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: "/",
    title: "The Craft Lance — Official Website | Digital Agency in Hyderabad",
    description:
      "The Craft Lance, founded by Videsh Thota, is based in Hyderabad and works with clients internationally.",
    images: [{ url: SITE.ogDefault, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Craft Lance — Official Website | Digital Agency in Hyderabad",
    description:
      "The Craft Lance, founded by Videsh Thota, is based in Hyderabad and works with clients internationally.",
    images: [SITE.ogDefault],
  },
  robots: { index: true, follow: true },
};

export async function generateMetadata() {
  const { google, bing } = await readRuntimeVerification();

  return {
    ...baseMetadata,
    ...(google || bing
      ? {
          verification: {
            ...(google ? { google } : {}),
            ...(bing ? { other: { "msvalidate.01": bing } } : {}),
          },
        }
      : {}),
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body className="bg-[#F6F8FC] text-[#001957] overflow-x-clip">{children}</body>
    </html>
  );
}
