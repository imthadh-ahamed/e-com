import type { Metadata } from "next";
import { BrandDetailView } from "@/features/brands/components/BrandDetailView";
import { findBrandBySlug, mockBrands } from "@/mock";

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return mockBrands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = findBrandBySlug(slug);
  if (!brand) return { title: "Brand Not Found" };
  return {
    title: brand.name,
    description: brand.description,
    alternates: { canonical: `/brands/${brand.slug}` },
  };
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { slug } = await params;
  return <BrandDetailView slug={slug} />;
}
