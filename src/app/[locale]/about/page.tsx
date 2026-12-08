import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import { ScrollReveal, ScrollStagger } from "@/components/Motion";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/about",
    title: dict.about.title,
    description: dict.about.lead,
    image: "/images/orlo-chair/dscf3943.webp",
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-16 lg:px-10">
      <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
        <ScrollReveal className="lg:col-span-6">
          <p className="eyebrow">{dict.about.eyebrow}</p>
          <h1 className="mt-2 font-serif text-4xl font-medium leading-tight sm:text-5xl">
            {dict.about.lead}
          </h1>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal/90">
            {dict.about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-charcoal/8 bg-sand lg:col-span-6">
          <Image
            src="/images/orlo-chair/dscf3943.webp"
            alt="Orlo Armchair studio view"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </ScrollReveal>
      </div>

      <section className="mt-24 border-t border-charcoal/10 pt-16">
        <ScrollReveal>
          <h2 className="font-serif text-3xl font-medium">{dict.about.materialsTitle}</h2>
        </ScrollReveal>
        <ScrollStagger className="mt-10 grid gap-10 md:grid-cols-3">
          {dict.about.materials.map((m) => (
            <div key={m.title} data-stagger-item>
              <h3 className="font-serif text-2xl font-medium">{m.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-taupe">{m.body}</p>
            </div>
          ))}
        </ScrollStagger>
      </section>
    </div>
  );
}
