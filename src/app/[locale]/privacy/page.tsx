import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { legalDocs } from "@/content/legal";
import { LegalPage } from "@/components/LegalPage";

export default async function PrivacyPage({
  params,
}: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return <LegalPage doc={legalDocs.privacy[locale]} locale={locale} />;
}
