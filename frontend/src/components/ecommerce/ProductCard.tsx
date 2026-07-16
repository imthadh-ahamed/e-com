"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Eye, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/atoms/RatingStars";
import { PriceTag } from "@/components/atoms/PriceTag";
import { ProductBadges } from "@/components/ecommerce/ProductBadges";
import { ROUTES } from "@/constants/routes";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils";
import type { Product, ProductViewMode } from "@/types";

interface ProductCardProps {
  product: Product;
  viewMode?: ProductViewMode;
  onQuickView?: (product: Product) => void;
  className?: string;
  priority?: boolean;
}

export function ProductCard({
  product,
  viewMode = "grid",
  onQuickView,
  className,
  priority = false,
}: ProductCardProps) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const wished = isInWishlist(product.id);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1];

  if (viewMode === "list") {
    return (
      <div
        className={cn(
          "group flex gap-4 rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md sm:gap-6",
          className
        )}
      >
        <Link
          href={ROUTES.product(product.slug)}
          className="relative aspect-square w-32 shrink-0 overflow-hidden rounded-lg bg-muted sm:w-44"
        >
          {primaryImage && (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              sizes="176px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}
          <ProductBadges product={product} className="absolute top-2 left-2" />
        </Link>
        <div className="flex flex-1 flex-col justify-between py-1">
          <div>
            <p className="text-xs text-muted-foreground">{product.brandName}</p>
            <Link href={ROUTES.product(product.slug)}>
              <h3 className="mt-0.5 line-clamp-2 font-medium text-foreground hover:text-primary">
                {product.name}
              </h3>
            </Link>
            <RatingStars
              rating={product.rating.average}
              reviewCount={product.rating.totalCount}
              size={14}
              className="mt-1.5"
            />
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
              {product.shortDescription}
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <PriceTag amount={product.price.amount} compareAtAmount={product.price.compareAtAmount} />
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={() => toggleWishlist(product)}>
                <Heart className={cn("size-4", wished && "fill-destructive text-destructive")} />
              </Button>
              <Button onClick={() => addItem(product)} disabled={product.availability === "out_of_stock"}>
                <ShoppingCart className="size-4" /> Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg",
        className
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Link href={ROUTES.product(product.slug)} className="relative block size-full">
          {primaryImage && (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className={cn(
                "object-cover transition-opacity duration-300",
                secondaryImage && "group-hover:opacity-0"
              )}
            />
          )}
          {secondaryImage && (
            <Image
              src={secondaryImage.url}
              alt={secondaryImage.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}
        </Link>
        <ProductBadges product={product} className="absolute top-2 left-2" />
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            variant="secondary"
            size="icon"
            className="size-8 shadow-md"
            onClick={() => toggleWishlist(product)}
            aria-label="Toggle wishlist"
          >
            <Heart className={cn("size-4", wished && "fill-destructive text-destructive")} />
          </Button>
          {onQuickView && (
            <Button
              variant="secondary"
              size="icon"
              className="size-8 shadow-md"
              onClick={() => onQuickView(product)}
              aria-label="Quick view"
            >
              <Eye className="size-4" />
            </Button>
          )}
        </div>
        {product.availability === "out_of_stock" && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/70">
            <span className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">
              Out of Stock
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3.5">
        <p className="text-xs text-muted-foreground">{product.brandName}</p>
        <Link href={ROUTES.product(product.slug)}>
          <h3 className="line-clamp-2 min-h-10 text-sm font-medium text-foreground hover:text-primary">
            {product.name}
          </h3>
        </Link>
        <RatingStars rating={product.rating.average} reviewCount={product.rating.totalCount} size={13} />
        <div className="mt-1 flex items-center justify-between gap-2">
          <PriceTag amount={product.price.amount} compareAtAmount={product.price.compareAtAmount} size="sm" />
        </div>
        <Button
          size="sm"
          className="mt-2 w-full"
          onClick={() => addItem(product)}
          disabled={product.availability === "out_of_stock"}
        >
          <ShoppingCart className="size-4" /> Add to Cart
        </Button>
      </div>
    </motion.div>
  );
}
