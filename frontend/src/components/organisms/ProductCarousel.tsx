"use client";

import { ProductCard } from "@/components/ecommerce/ProductCard";
import { ProductCardSkeleton } from "@/components/ecommerce/ProductCardSkeleton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Product } from "@/types";

interface ProductCarouselProps {
  products: Product[];
  isLoading?: boolean;
  onQuickView?: (product: Product) => void;
}

export function ProductCarousel({ products, isLoading, onQuickView }: ProductCarouselProps) {
  const items = isLoading ? Array.from({ length: 6 }) : products;

  return (
    <Carousel opts={{ align: "start" }} className="w-full">
      <CarouselContent className="-ml-4">
        {items.map((product, index) => (
          <CarouselItem
            key={isLoading ? index : (product as Product).id}
            className="basis-1/2 pl-4 sm:basis-1/3 lg:basis-1/4"
          >
            {isLoading ? (
              <ProductCardSkeleton />
            ) : (
              <ProductCard product={product as Product} onQuickView={onQuickView} />
            )}
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
}
