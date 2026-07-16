"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/atoms/RatingStars";
import { PriceTag } from "@/components/atoms/PriceTag";
import { AvailabilityBadge } from "@/components/atoms/AvailabilityBadge";
import { ROUTES } from "@/constants/routes";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/types";

interface QuickViewModalProps {
  product: Product | null;
  onOpenChange: (open: boolean) => void;
}

export function QuickViewModal({ product, onOpenChange }: QuickViewModalProps) {
  const { addItem } = useCart();

  return (
    <Dialog open={Boolean(product)} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        {product && (
          <>
            <DialogHeader>
              <DialogTitle className="sr-only">{product.name}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                {product.images[0] && (
                  <Image
                    src={product.images[0].url}
                    alt={product.images[0].alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 640px) 40vw, 90vw"
                  />
                )}
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-sm text-muted-foreground">{product.brandName}</p>
                <h2 className="text-xl font-semibold text-foreground">{product.name}</h2>
                <RatingStars
                  rating={product.rating.average}
                  reviewCount={product.rating.totalCount}
                />
                <PriceTag
                  amount={product.price.amount}
                  compareAtAmount={product.price.compareAtAmount}
                  size="lg"
                />
                <AvailabilityBadge availability={product.availability} />
                <p className="text-sm text-muted-foreground">{product.shortDescription}</p>
                <div className="mt-2 flex flex-col gap-2">
                  <Button
                    onClick={() => addItem(product)}
                    disabled={product.availability === "out_of_stock"}
                  >
                    <ShoppingCart className="size-4" /> Add to Cart
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href={ROUTES.product(product.slug)}>View Full Details</Link>
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
