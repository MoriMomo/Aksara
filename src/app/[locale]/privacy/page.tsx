import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { legalDocs } from "@/content/legal";
import { buildPageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const doc = legalDocs.privacy[locale];
  return buildPageMetadata({
    locale,
    path: "/privacy",
    title: doc.title,
    description: doc.sections[0].body[0],
  });
}

export default async function PrivacyPage({
  params,
}: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return <LegalPage doc={legalDocs.privacy[locale]} locale={locale} />;
}
