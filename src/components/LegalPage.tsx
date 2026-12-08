import Link from "next/link";
import type { LegalDoc } from "@/content/legal";
import type { Locale } from "@/i18n/config";
import { ScrollReveal } from "./Motion";

export function LegalPage({
  doc,
  locale,
}: {
  doc: LegalDoc;
  locale: Locale;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-12 md:pt-16 lg:px-10">
      <ScrollReveal>
        <Link
          href={`/${locale}`}
          className="eyebrow inline-block transition-colors duration-150 hover:text-charcoal"
        >
          ← {doc.backLabel}
        </Link>
        <h1 className="mt-4 font-serif text-4xl font-medium sm:text-5xl">
          {doc.title}
        </h1>
        <p className="mt-2 text-sm text-taupe">{doc.updated}</p>
      </ScrollReveal>

      <div className="mt-12 space-y-10 border-t border-charcoal/10 pt-10">
        {doc.sections.map((section) => (
          <ScrollReveal key={section.heading}>
            <h2 className="font-serif text-2xl font-medium text-charcoal">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3 text-base leading-relaxed text-charcoal/85">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
