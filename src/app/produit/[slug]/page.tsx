import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getComplementaryProducts,
  getProduct,
  getRelatedProducts,
  products,
  startingPrice,
} from "@/lib/products";
import { reviews } from "@/lib/content";
import { SITE_URL, jsonLdString } from "@/lib/utils";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { ProductCard } from "@/components/ProductCard";
import { CTA, SectionHead } from "@/components/ui";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.flavor} · ${product.culture}`,
    description: `${product.description.slice(0, 155)}…`,
    alternates: { canonical: `/produit/${product.slug}` },
    openGraph: {
      title: `${product.name} · BLENDIT`,
      description: product.description.slice(0, 200),
      images: [{ url: product.images[0], width: 900, height: 900, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const productReviews = reviews.filter((r) => r.ref === product.slug);
  const related = getRelatedProducts(product);
  const complementary = getComplementaryProducts(product, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} — ${product.subtitle}`,
    description: product.description,
    image: product.images.map((i) => `${SITE_URL}${i}`),
    brand: { "@type": "Brand", name: "BLENDIT" },
    manufacturer: { "@type": "Organization", name: "Jungle Grower" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: startingPrice(product),
      highPrice: Math.max(...product.variants.map((v) => v.price)),
      offerCount: product.variants.length,
      availability:
        product.stock === "epuise"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <ProductDetail product={product} reviews={productReviews} />

      {/* Fleurs complémentaires — pour composer un blend */}
      <section className="bg-ink py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <SectionHead
            eyebrow="L'art du blend"
            title="Marie-la avec un autre registre"
            accent={[4]}
            dark
          >
            <CTA href={`/composer?fleur=${product.slug}`} variant="lime">
              Ouvrir le composeur <span aria-hidden>→</span>
            </CTA>
          </SectionHead>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {complementary.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Même famille */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20">
        <SectionHead eyebrow="Dans la même famille" title="Tu pourrais aussi aimer" accent={[3]} />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
