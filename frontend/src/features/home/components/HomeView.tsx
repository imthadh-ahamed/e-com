"use client";

import { HeroSection } from "@/features/home/components/HeroSection";
import { FeaturedCategoriesSection } from "@/features/home/components/FeaturedCategoriesSection";
import { FlashDealsSection } from "@/features/home/components/FlashDealsSection";
import { HomeProductSection } from "@/features/home/components/HomeProductSection";
import { BrandsSection } from "@/features/home/components/BrandsSection";
import { CtaSection } from "@/features/home/components/CtaSection";
import { TestimonialsSection } from "@/components/organisms/TestimonialsSection";
import { NewsletterForm } from "@/components/molecules/NewsletterForm";
import {
  useFeaturedProducts,
  useNewArrivals,
  useBestSellers,
  useTrendingProducts,
  useRecommendedProducts,
  useRecentlyAdded,
} from "@/hooks/useProducts";
import { ROUTES } from "@/constants/routes";
import { mockTestimonials } from "@/mock";

export function HomeView() {
  const featured = useFeaturedProducts(8);
  const trending = useTrendingProducts(8);
  const newArrivals = useNewArrivals(8);
  const bestSellers = useBestSellers(8);
  const recommended = useRecommendedProducts(8);
  const recentlyAdded = useRecentlyAdded(8);

  return (
    <>
      <HeroSection />
      <FeaturedCategoriesSection />
      <HomeProductSection
        title="Featured Products"
        subtitle="Hand-picked products our customers love"
        viewAllHref={ROUTES.products}
        products={featured.data}
        isLoading={featured.isLoading}
      />
      <FlashDealsSection />
      <HomeProductSection
        title="Trending Now"
        subtitle="What's popular across Huebox this week"
        viewAllHref={`${ROUTES.products}?sort=rating`}
        products={trending.data}
        isLoading={trending.isLoading}
      />
      <BrandsSection />
      <HomeProductSection
        title="New Arrivals"
        subtitle="The latest additions to our catalog"
        viewAllHref={`${ROUTES.products}?sort=newest`}
        products={newArrivals.data}
        isLoading={newArrivals.isLoading}
      />
      <HomeProductSection
        title="Best Sellers"
        subtitle="Our most-loved products, ranked by sales"
        viewAllHref={`${ROUTES.products}?sort=best_selling`}
        products={bestSellers.data}
        isLoading={bestSellers.isLoading}
      />
      <HomeProductSection
        title="Recommended For You"
        subtitle="Picks based on what's trending in your favorite categories"
        products={recommended.data}
        isLoading={recommended.isLoading}
      />
      <HomeProductSection
        title="Recently Added"
        subtitle="Fresh off the shelves"
        products={recentlyAdded.data}
        isLoading={recentlyAdded.isLoading}
      />
      <TestimonialsSection testimonials={mockTestimonials} />
      <section className="container-page pb-20">
        <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center sm:px-12">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
            Never miss a deal
          </h2>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            Subscribe for exclusive discounts, new arrivals, and Huebox-only offers.
          </p>
          <NewsletterForm className="mx-auto mt-6 max-w-md" />
        </div>
      </section>
      <CtaSection />
    </>
  );
}
