import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import { CustomOrderForm } from "@/components/CustomOrderForm";
import { ScrollReveal, ScrollStagger } from "@/components/Motion";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/custom-order">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/custom-order",
    title: dict.custom.title,
    description: dict.custom.intro,
  });
}

export default async function CustomOrderPage({
  params,
}: PageProps<"/[locale]/custom-order">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-4xl px-6 pb-24 pt-16 lg:px-10">
      <ScrollReveal>
        <p className="eyebrow">LUC3NTTHINGS</p>
        <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
          {dict.custom.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-taupe">
          {dict.custom.intro}
        </p>
      </ScrollReveal>

      <ScrollStagger className="mt-14 grid gap-8 border-y border-charcoal/10 py-10 md:grid-cols-3">
        {dict.custom.steps.map((step, i) => (
          <div key={step.title} data-stagger-item>
            <span className="eyebrow tabular-nums">0{i + 1}</span>
            <h2 className="mt-2 font-serif text-2xl font-medium">{step.title}</h2>
            <p className="mt-2 text-base leading-relaxed text-taupe">{step.body}</p>
          </div>
        ))}
      </ScrollStagger>

      <ScrollReveal className="mt-14">
        <CustomOrderForm locale={locale} dict={dict} />
      </ScrollReveal>
    </div>
  );
}
