import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/Motion";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/contact",
    title: dict.contact.title,
    description: dict.contact.intro,
  });
}

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-16 lg:px-10">
      <ScrollReveal>
        <p className="eyebrow">LUC3NTTHINGS</p>
        <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
          {dict.contact.title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-taupe">
          {dict.contact.intro}
        </p>
      </ScrollReveal>

      <div className="mt-14 grid gap-16 md:grid-cols-12">
        <ScrollReveal className="space-y-8 md:col-span-5">
          <div>
            <p className="eyebrow">{dict.contact.whatsapp}</p>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block font-serif text-2xl font-medium hover:text-clay"
            >
              {site.whatsappDisplay}
            </a>
          </div>
          <div>
            <p className="eyebrow">{dict.contact.email}</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 block font-serif text-2xl font-medium hover:text-clay"
            >
              {site.email}
            </a>
          </div>
          <div>
            <p className="eyebrow">{dict.contact.instagram}</p>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block font-serif text-2xl font-medium hover:text-clay"
            >
              @{site.instagram}
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="md:col-span-7">
          <h2 className="font-serif text-2xl font-medium">{dict.contact.formTitle}</h2>
          <div className="mt-6">
            <ContactForm dict={dict} />
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
