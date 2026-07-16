import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/features/products/components/ProductDetailView";
import { JsonLd } from "@/components/common/JsonLd";
import { findProductBySlug, mockProducts } from "@/mock";
import { SITE_CONFIG } from "@/constants/site";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return mockProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images.map((image) => ({ url: image.url })),
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = findProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.shortDescription,
          sku: product.sku,
          brand: { "@type": "Brand", name: product.brandName },
          image: product.images.map((image) => image.url),
          offers: {
            "@type": "Offer",
            url: `${SITE_CONFIG.url}/products/${product.slug}`,
            priceCurrency: product.price.currency,
            price: product.price.amount,
            availability:
              product.availability === "out_of_stock"
                ? "https://schema.org/OutOfStock"
                : "https://schema.org/InStock",
          },
          aggregateRating: product.rating.totalCount
            ? {
                "@type": "AggregateRating",
                ratingValue: product.rating.average,
                reviewCount: product.rating.totalCount,
              }
            : undefined,
        }}
      />
      <ProductDetailView slug={slug} />
    </>
  );
}
