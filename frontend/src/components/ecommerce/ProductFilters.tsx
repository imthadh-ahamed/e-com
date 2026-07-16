"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/atoms/RatingStars";
import { useCategories } from "@/hooks/useCategories";
import { useBrands } from "@/hooks/useBrands";
import { formatCurrency } from "@/utils/format";
import type { ProductAvailability, ProductFilters as ProductFiltersType } from "@/types";

const AVAILABILITY_OPTIONS: { value: ProductAvailability; label: string }[] = [
  { value: "in_stock", label: "In Stock" },
  { value: "low_stock", label: "Low Stock" },
  { value: "preorder", label: "Pre-order" },
];

interface ProductFiltersProps {
  filters: ProductFiltersType;
  onChange: (filters: ProductFiltersType) => void;
  priceBounds: { min: number; max: number };
}

export function ProductFilters({ filters, onChange, priceBounds }: ProductFiltersProps) {
  const { data: categories = [] } = useCategories();
  const { data: brands = [] } = useBrands();

  const toggleArrayValue = <K extends "categoryIds" | "brandIds" | "availability">(
    key: K,
    value: string
  ) => {
    const current = (filters[key] as string[] | undefined) ?? [];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange({ ...filters, [key]: next.length ? next : undefined });
  };

  const priceRange: [number, number] = [
    filters.minPrice ?? priceBounds.min,
    filters.maxPrice ?? priceBounds.max,
  ];

  const hasActiveFilters =
    (filters.categoryIds?.length ?? 0) > 0 ||
    (filters.brandIds?.length ?? 0) > 0 ||
    (filters.availability?.length ?? 0) > 0 ||
    filters.minRating != null ||
    filters.minPrice != null ||
    filters.maxPrice != null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Filters</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={() => onChange({})}>
            Clear all
          </Button>
        )}
      </div>
      <Accordion type="multiple" defaultValue={["category", "brand", "price", "rating", "availability"]}>
        <AccordionItem value="category">
          <AccordionTrigger>Category</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-2.5">
              {categories.map((category) => (
                <label key={category.id} className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <Checkbox
                    checked={filters.categoryIds?.includes(category.id) ?? false}
                    onCheckedChange={() => toggleArrayValue("categoryIds", category.id)}
                  />
                  <span className="flex-1">{category.name}</span>
                  <span className="text-xs text-muted-foreground">{category.productCount}</span>
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="brand">
          <AccordionTrigger>Brand</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-2.5">
              {brands.map((brand) => (
                <label key={brand.id} className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <Checkbox
                    checked={filters.brandIds?.includes(brand.id) ?? false}
                    onCheckedChange={() => toggleArrayValue("brandIds", brand.id)}
                  />
                  <span className="flex-1">{brand.name}</span>
                  <span className="text-xs text-muted-foreground">{brand.productCount}</span>
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger>Price Range</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-4 px-1">
              <Slider
                min={priceBounds.min}
                max={priceBounds.max}
                step={5}
                value={priceRange}
                onValueChange={([min, max]) => onChange({ ...filters, minPrice: min, maxPrice: max })}
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{formatCurrency(priceRange[0])}</span>
                <span>{formatCurrency(priceRange[1])}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="rating">
          <AccordionTrigger>Rating</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-2.5">
              {[4, 3, 2, 1].map((rating) => (
                <label key={rating} className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <Checkbox
                    checked={filters.minRating === rating}
                    onCheckedChange={(checked) =>
                      onChange({ ...filters, minRating: checked ? rating : undefined })
                    }
                  />
                  <RatingStars rating={rating} size={14} />
                  <span className="text-muted-foreground">& up</span>
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="availability">
          <AccordionTrigger>Availability</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-2.5">
              {AVAILABILITY_OPTIONS.map((option) => (
                <label key={option.value} className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <Checkbox
                    checked={filters.availability?.includes(option.value) ?? false}
                    onCheckedChange={() => toggleArrayValue("availability", option.value)}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
