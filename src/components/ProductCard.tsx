import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/content/products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatIDR } from "@/lib/format";

export function ProductCard({
  product,
  locale,
  dict,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary["shop"];
}) {
  return (
    <Link href={`/${locale}/shop/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-charcoal/8 bg-sand">
        <Image
          src={product.images[0]}
          alt={product.name[locale]}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover mix-blend-multiply transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-0"
        />
        <Image
          src={product.hoverImage}
          alt={product.name[locale]}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover opacity-0 mix-blend-multiply transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <h3 className="font-serif text-[1.65rem] font-medium leading-snug text-charcoal">
            {product.name[locale]}
          </h3>
          <p className="mt-1 text-sm text-taupe">{product.tagline[locale]}</p>
        </div>
        <p className="shrink-0 text-sm font-medium text-charcoal tabular-nums">
          {product.priceFrom !== null
            ? `${dict.priceFrom} ${formatIDR(product.priceFrom)}`
            : dict.priceOnRequest}
        </p>
      </div>
    </Link>
  );
}
