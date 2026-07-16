"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  const [isZooming, setIsZooming] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = images[activeIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%` });
  };

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      <div className="flex gap-3 overflow-x-auto sm:flex-col sm:overflow-visible">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "relative aspect-square size-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors sm:size-20",
              index === activeIndex ? "border-primary" : "border-transparent hover:border-muted-foreground/30"
            )}
          >
            <Image src={image.url} alt={image.alt} fill className="object-cover" sizes="80px" />
          </button>
        ))}
      </div>
      <div
        ref={containerRef}
        className="relative aspect-square flex-1 cursor-zoom-in overflow-hidden rounded-2xl bg-muted"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
      >
        {active && (
          <Image
            src={active.url}
            alt={active.alt}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 90vw"
            className={cn(
              "object-cover transition-transform duration-300 ease-out",
              isZooming ? "scale-[1.8]" : "scale-100"
            )}
            style={zoomStyle}
          />
        )}
      </div>
    </div>
  );
}
