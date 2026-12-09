import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import { products } from "@/content/products";
import { ProductCard } from "@/components/ProductCard";
import {
  HeroEntrance,
  ScrollParallax,
  ScrollReveal,
  ScrollStagger,
} from "@/components/Motion";
import { HeroHoloBackdrop } from "@/components/HeroHoloBackdrop";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "",
    title: dict.meta.title,
    description: dict.meta.description,
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <>
      {/* Hero — visual-first on mobile, 50/50 split on desktop */}
      <HeroEntrance className="grid bg-charcoal text-bone lg:min-h-[calc(100vh-4rem)] lg:grid-cols-12">
        <div className="relative flex flex-col justify-center overflow-hidden px-6 py-10 lg:col-span-6 lg:px-14 lg:py-24">
          <HeroHoloBackdrop />

          <div className="relative z-10">
            <p data-hero-item className="eyebrow text-sand/85">
              {dict.hero.eyebrow}
            </p>
            <h1
              data-hero-item
              className="mt-3 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:mt-4 lg:text-6xl"
            >
              {dict.hero.title}
            </h1>
            <p
              data-hero-item
              className="mt-4 max-w-lg text-base leading-relaxed text-sand/90 lg:mt-6"
            >
              {dict.hero.subtitle}
            </p>
            <div data-hero-item className="mt-7 lg:mt-10">
              <Link
                href={`/${locale}/shop`}
                className="btn w-full border-sand/65 bg-charcoal/50 text-bone backdrop-blur-[2px] hover:border-bone hover:bg-bone hover:text-charcoal sm:w-auto"
              >
                {dict.hero.cta}
              </Link>
            </div>
          </div>
        </div>

        <div
          data-hero-media
          className="relative order-first h-[44svh] min-h-[280px] bg-sand lg:order-last lg:col-span-6 lg:h-auto lg:min-h-full"
        >
          <Image
            src="/images/orlo-chair/dscf3932.webp"
            alt="Orlo Armchair"
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </HeroEntrance>

      {/* Brand values — architectural rule-divided band */}
      <section className="border-b border-charcoal/10 bg-bone">
        <ScrollStagger className="mx-auto grid max-w-7xl divide-y divide-charcoal/10 px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
          {dict.home.values.map((val) => (
            <div
              key={val.title}
              data-stagger-item
              className="py-10 first:pt-12 last:pb-12 md:px-8 md:py-16 md:first:pl-0 md:last:pr-0"
            >
              <h2 className="font-serif text-2xl font-medium text-charcoal">
                {val.title}
              </h2>
              <p className="mt-2.5 max-w-sm text-base leading-relaxed text-taupe">
                {val.body}
              </p>
            </div>
          ))}
        </ScrollStagger>
      </section>

      {/* Featured collection — staggered asymmetric gallery rhythm */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
        <ScrollReveal className="flex flex-col justify-between gap-6 border-b border-charcoal/10 pb-8 sm:flex-row sm:items-end">
          <h2 className="font-serif text-3xl font-medium tracking-[-0.01em] sm:text-5xl">
            {dict.home.featuredTitle}
          </h2>
          <Link
            href={`/${locale}/shop`}
            className="text-sm font-medium text-charcoal underline decoration-charcoal/35 underline-offset-4 transition-colors duration-150 hover:text-clay hover:decoration-clay"
          >
            {dict.home.viewAll}
          </Link>
        </ScrollReveal>

        <ScrollStagger className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2">
          {products.map((product) => (
            <div key={product.slug} data-stagger-item className="md:even:mt-16">
              <ProductCard product={product} locale={locale} dict={dict.shop} />
            </div>
          ))}
        </ScrollStagger>
      </section>

      {/* Craftsmanship editorial split */}
      <section className="border-t border-charcoal/10 bg-sand/65">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-12 lg:px-10">
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <ScrollParallax
              offset={-14}
              className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-charcoal/8 bg-sand"
            >
              <Image
                src="/images/orlo-chair/dscf3922.webp"
                alt="Orlo leather strap and brass buckle detail"
                fill
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="object-cover"
              />
            </ScrollParallax>
            <ScrollParallax
              offset={14}
              className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[12px] border border-charcoal/8 bg-sand"
            >
              <Image
                src="/images/akarsa-chair/detail.webp"
                alt="Akarsa hand-bound rattan joints"
                fill
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="object-cover mix-blend-multiply"
              />
            </ScrollParallax>
          </div>

          <ScrollReveal delay={0.08} className="lg:col-span-5 lg:pl-6">
            <p className="eyebrow">{dict.home.craftEyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.01em] sm:text-4xl">
              {dict.home.craftTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/85">
              {dict.home.craftBody}
            </p>
            <div className="mt-8">
              <Link href={`/${locale}/about`} className="btn">
                {dict.home.craftCta}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Custom order banner */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center lg:py-28">
        <ScrollReveal>
          <h2 className="font-serif text-3xl font-medium tracking-[-0.01em] sm:text-5xl">
            {dict.home.customTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-taupe">
            {dict.home.customBody}
          </p>
          <div className="mt-8">
            <Link href={`/${locale}/custom-order`} className="btn btn-solid">
              {dict.home.customCta}
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
