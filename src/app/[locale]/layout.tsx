import type { Metadata, Viewport } from "next";
import { Manrope, Newsreader } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/content/site";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawerLazy } from "@/components/CartDrawerLazy";
import { MobileBottomNav } from "@/components/MobileBottomNav";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-newsreader",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#f7f4ee",
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.meta.title,
      template: `%s | ${site.name}`,
    },
    description: dict.meta.description,
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: site.name,
    },
    icons: {
      apple: "/icons/apple-touch-icon.png",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: `+${site.whatsapp}`,
    sameAs: [site.instagramUrl],
  };

  return (
    <html lang={locale} className={`${newsreader.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <CartProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:text-bone"
          >
            {locale === "id" ? "Lewati ke konten utama" : "Skip to main content"}
          </a>
          <Header locale={locale} dict={dict} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer locale={locale} dict={dict} />
          <MobileBottomNav locale={locale} dict={dict} />
          <CartDrawerLazy locale={locale} dict={dict} />
        </CartProvider>
      </body>
    </html>
  );
}
