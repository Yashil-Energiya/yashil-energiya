import "@/scss/globals.scss";
import type { Metadata, Viewport } from "next";
import { Sofia_Sans } from "next/font/google";
import { TheHeader } from "@/components/HeaderComponent/TheHeader";
import { TheFooter } from "@/components/FooterComponent/TheFooter";
import { TheFooterMinimal } from "@/components/FooterComponent/TheFooterMinimal";
import { FooterSwitcher } from "@/components/FooterComponent/FooterSwitcher";
import { Locale, hasLocale } from "next-intl";
import { ClientMessages } from "@/i18n/ClientMessages";
import ScrollToTopButton from "@/components/ui/ScrollButton/ScrollToTopButton";
import { TheAssistant } from "@/components/AssistantComponent/TheAssistant";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import {
  createStaticMetadata,
  organizationJsonLd,
  siteUrl,
  websiteJsonLd,
} from "@/lib/seo";
import { TheJsonLd } from "@/components/JsonLd/TheJsonLd";
import { ThirdPartyScripts } from "@/components/ThirdPartyScripts/ThirdPartyScripts";

const gaMeasurementId =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-Q1YP3BBCL1";

const sofia = Sofia_Sans({
  // latin-ext holds the Uzbek ğ and ş
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const metadata = createStaticMetadata(locale, "home");

  return {
    ...metadata,
    metadataBase: new URL(siteUrl),
    title: {
      default: String(metadata.title),
      template: "%s | Yashil Energiya",
    },
    applicationName: "Yashil Energiya",
    generator: "Next.js",
    icons: {
      icon: "/logo_cut.svg",
      shortcut: "/favicon.ico",
      apple: "/logo_2.png",
    },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  // Lets next-intl read the locale without headers, so pages can render statically.
  setRequestLocale(locale);

  return (
    <html lang={locale}>
      <head>
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
      </head>
      <body className={sofia.className}>
        <TheJsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [organizationJsonLd(locale), websiteJsonLd(locale)],
          }}
        />
        <div className="wrapper">
          <ClientMessages>
            <TheHeader />
            <main className="main">
              {children}
              <ScrollToTopButton />
            </main>
            <FooterSwitcher
              main={<TheFooter />}
              minimal={<TheFooterMinimal />}
            />
            <TheAssistant />
          </ClientMessages>
        </div>
        <ThirdPartyScripts gaMeasurementId={gaMeasurementId} />
      </body>
    </html>
  );
}
