import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { legalDocs } from "@/content/legal";
import { buildPageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/terms">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const doc = legalDocs.terms[locale];
  return buildPageMetadata({
    locale,
    path: "/terms",
    title: doc.title,
    description: doc.sections[0].body[0],
  });
}

export default async function TermsPage({
  params,
}: PageProps<"/[locale]/terms">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return <LegalPage doc={legalDocs.terms[locale]} locale={locale} />;
}
