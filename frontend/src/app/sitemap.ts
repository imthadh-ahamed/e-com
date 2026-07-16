import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/constants/site";
import { mockProducts, mockCategories, mockBrands } from "@/mock";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/products",
    "/categories",
    "/brands",
    "/offers",
    "/search",
    "/about",
    "/contact",
    "/faq",
    "/terms",
    "/privacy",
  ].map((path) => ({
    url: `${SITE_CONFIG.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const productRoutes = mockProducts.map((product) => ({
    url: `${SITE_CONFIG.url}/products/${product.slug}`,
    lastModified: product.createdAt,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const categoryRoutes = mockCategories.map((category) => ({
    url: `${SITE_CONFIG.url}/categories/${category.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  const brandRoutes = mockBrands.map((brand) => ({
    url: `${SITE_CONFIG.url}/brands/${brand.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...productRoutes, ...categoryRoutes, ...brandRoutes];
}
