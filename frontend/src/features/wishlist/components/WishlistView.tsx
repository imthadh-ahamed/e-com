"use client";

import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Heart, ShoppingCart, Share2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/molecules/EmptyState";
import { PriceTag } from "@/components/atoms/PriceTag";
import { useWishlist } from "@/hooks/useWishlist";
import { findProductBySlug } from "@/mock";
import { ROUTES } from "@/constants/routes";

export function WishlistView() {
  const { items, removeItem, moveToCart } = useWishlist();

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "My Huebox Wishlist", url });
      } catch {
        // cancelled
      }
      return;
    }
    await navigator.clipboard.writeText(url);
    toast.success("Wishlist link copied to clipboard");
  };

  if (items.length === 0) {
    return (
      <div className="container-page section-y">
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save items you love and find them here anytime."
          action={
            <Button asChild>
              <Link href={ROUTES.products}>Discover Products</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-page section-y">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          My Wishlist ({items.length})
        </h1>
        <Button variant="outline" onClick={handleShare}>
          <Share2 className="size-4" /> Share Wishlist
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => {
          const product = findProductBySlug(item.slug);
          return (
            <div key={item.id} className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card">
              <button
                onClick={() => removeItem(item.productId)}
                className="absolute top-2 right-2 z-10 flex size-8 items-center justify-center rounded-full bg-background/90 text-muted-foreground shadow-sm hover:text-destructive"
                aria-label="Remove from wishlist"
              >
                <X className="size-4" />
              </button>
              <Link href={ROUTES.product(item.slug)} className="relative aspect-square overflow-hidden bg-muted">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="25vw" />
              </Link>
              <div className="flex flex-1 flex-col gap-2 p-3.5">
                <Link href={ROUTES.product(item.slug)} className="line-clamp-2 text-sm font-medium text-foreground hover:text-primary">
                  {item.name}
                </Link>
                <PriceTag amount={item.price} compareAtAmount={item.compareAtPrice} size="sm" />
                <Button
                  size="sm"
                  className="mt-1"
                  disabled={!item.inStock || !product}
                  onClick={() => product && moveToCart(product)}
                >
                  <ShoppingCart className="size-4" /> {item.inStock ? "Move to Cart" : "Out of Stock"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
