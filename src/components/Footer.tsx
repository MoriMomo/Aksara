import Link from "next/link";
import { site } from "@/content/site";
import { NewsletterForm } from "./NewsletterForm";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const otherLocale: Locale = locale === "en" ? "id" : "en";

  return (
    <footer className="bg-charcoal text-bone">
      <div className="mx-auto max-w-7xl px-6 pb-28 pt-20 md:pb-20 lg:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <NewsletterForm dict={dict.newsletter} />
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="eyebrow text-sand/75">{dict.footer.explore}</p>
            <ul className="mt-5 space-y-3 text-base text-sand">
              <li>
                <Link href={`/${locale}/shop`} className="hover:text-bone">
                  {dict.nav.shop}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/custom-order`} className="hover:text-bone">
                  {dict.nav.custom}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-bone">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-bone">
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-sand/75">{dict.footer.contact}</p>
            <ul className="mt-5 space-y-3 text-base text-sand">
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bone"
                >
                  WhatsApp {site.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-bone">
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bone"
                >
                  @{site.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-sand/15 pt-8 text-sm text-sand/80 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>
              © 2026 {site.name}. {dict.footer.rights}
            </p>
            <Link
              href={`/${locale}/terms`}
              className="text-sand/85 underline decoration-sand/30 underline-offset-4 hover:text-bone"
            >
              {dict.footer.terms}
            </Link>
            <Link
              href={`/${locale}/privacy`}
              className="text-sand/85 underline decoration-sand/30 underline-offset-4 hover:text-bone"
            >
              {dict.footer.privacy}
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <span>{dict.footer.language}:</span>
            <Link href={`/${otherLocale}`} className="text-sand underline underline-offset-4">
              {otherLocale === "id" ? "Bahasa Indonesia" : "English"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
