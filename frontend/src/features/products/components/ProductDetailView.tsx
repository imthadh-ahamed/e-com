"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, ShoppingCart, Zap, Truck, ShieldCheck, RotateCcw, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { ShareButton } from "@/components/molecules/ShareButton";
import { RatingStars } from "@/components/atoms/RatingStars";
import { PriceTag } from "@/components/atoms/PriceTag";
import { AvailabilityBadge } from "@/components/atoms/AvailabilityBadge";
import { QuantitySelector } from "@/components/atoms/QuantitySelector";
import { ProductGallery } from "@/components/ecommerce/ProductGallery";
import { VariantSelector } from "@/components/ecommerce/VariantSelector";
import { SpecificationsTable } from "@/components/ecommerce/SpecificationsTable";
import { ProductCarousel } from "@/components/organisms/ProductCarousel";
import { ReviewsSummary } from "@/components/organisms/ReviewsSummary";
import { ReviewCard } from "@/components/molecules/ReviewCard";
import { EmptyState } from "@/components/molecules/EmptyState";
import { useProduct, useRelatedProducts, useFrequentlyBoughtTogether, useProductReviews } from "@/hooks/useProduct";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import type { CartItemVariant } from "@/types";

export function ProductDetailView({ slug }: { slug: string }) {
  const router = useRouter();
  const { data: product, isLoading } = useProduct(slug);
  const { data: relatedProducts = [] } = useRelatedProducts(product);
  const { data: frequentlyBought = [] } = useFrequentlyBoughtTogether(product);
  const { data: reviews = [], isLoading: reviewsLoading } = useProductReviews(product?.id);
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);

  const selectedVariants: CartItemVariant[] = useMemo(() => {
    if (!product) return [];
    return product.variants.map((group) => {
      const optionId = selectedOptions[group.name];
      const option = group.options.find((o) => o.id === optionId) ?? group.options[0];
      return { groupName: group.label, optionLabel: option?.label ?? "" };
    });
  }, [product, selectedOptions]);

  if (isLoading) {
    return <div className="container-page section-y text-center text-muted-foreground">Loading product...</div>;
  }

  if (!product) {
    return (
      <div className="container-page section-y">
        <EmptyState title="Product not found" description="This product may have been removed or is no longer available." />
      </div>
    );
  }

  const wished = isInWishlist(product.id);

  const handleAddToCart = () => addItem(product, quantity, selectedVariants);
  const handleBuyNow = () => {
    addItem(product, quantity, selectedVariants);
    router.push(ROUTES.checkout);
  };

  return (
    <div className="container-page section-y">
      <Breadcrumbs
        items={[
          { label: product.categoryName, href: ROUTES.category(product.categorySlug) },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} />

        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-medium text-primary">{product.brandName}</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {product.name}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <RatingStars rating={product.rating.average} reviewCount={product.rating.totalCount} showValue />
            <Separator orientation="vertical" className="h-4" />
            <span className="text-sm text-muted-foreground">SKU: {product.sku}</span>
          </div>

          <PriceTag amount={product.price.amount} compareAtAmount={product.price.compareAtAmount} size="lg" />
          <AvailabilityBadge availability={product.availability} />

          <p className="leading-relaxed text-muted-foreground">{product.shortDescription}</p>

          <Separator />

          {product.variants.map((group) => (
            <VariantSelector
              key={group.id}
              group={group}
              selectedOptionId={selectedOptions[group.name] ?? group.options[0]?.id}
              onSelect={(optionId) =>
                setSelectedOptions((prev) => ({ ...prev, [group.name]: optionId }))
              }
            />
          ))}

          <div>
            <p className="mb-2 text-sm font-medium text-foreground">Quantity</p>
            <QuantitySelector quantity={quantity} onChange={setQuantity} max={Math.max(1, product.stockCount)} />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="flex-1"
              onClick={handleAddToCart}
              disabled={product.availability === "out_of_stock"}
            >
              <ShoppingCart className="size-4" /> Add to Cart
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="flex-1"
              onClick={handleBuyNow}
              disabled={product.availability === "out_of_stock"}
            >
              <Zap className="size-4" /> Buy Now
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="size-11" onClick={() => toggleWishlist(product)}>
                <Heart className={cn("size-4.5", wished && "fill-destructive text-destructive")} />
              </Button>
              <ShareButton title={product.name} text={product.shortDescription} />
            </div>
          </div>

          <div className="mt-2 grid grid-cols-1 gap-3 rounded-xl border border-border p-4 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Truck className="size-4 text-primary" /> Free shipping over $75
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <RotateCcw className="size-4 text-primary" /> 30-day returns
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="size-4 text-primary" /> Secure checkout
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="description" className="mt-14">
        <TabsList>
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="specifications">Specifications</TabsTrigger>
          <TabsTrigger value="reviews">
            Reviews ({product.rating.totalCount})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="max-w-3xl">
          <div className="flex flex-col gap-4 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
            {product.description}
          </div>
        </TabsContent>
        <TabsContent value="specifications">
          <SpecificationsTable specifications={product.specifications} />
        </TabsContent>
        <TabsContent value="reviews">
          <div className="max-w-3xl">
            <ReviewsSummary rating={product.rating} />
            <Separator className="my-6" />
            {reviewsLoading ? (
              <p className="text-sm text-muted-foreground">Loading reviews...</p>
            ) : reviews.length ? (
              <div className="flex flex-col">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <EmptyState icon={MessageSquare} title="No reviews yet" description="Be the first to review this product." />
            )}
          </div>
        </TabsContent>
      </Tabs>

      {frequentlyBought.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-semibold text-foreground">Frequently Bought Together</h2>
          <ProductCarousel products={frequentlyBought} />
        </section>
      )}

      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-semibold text-foreground">Related Products</h2>
          <ProductCarousel products={relatedProducts} />
        </section>
      )}
    </div>
  );
}
