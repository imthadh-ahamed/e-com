"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductVariantGroup } from "@/types";

interface VariantSelectorProps {
  group: ProductVariantGroup;
  selectedOptionId?: string;
  onSelect: (optionId: string) => void;
}

export function VariantSelector({ group, selectedOptionId, onSelect }: VariantSelectorProps) {
  const isColor = group.name === "color";

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-foreground">
        {group.label}
        {selectedOptionId && (
          <span className="ml-1.5 font-normal text-muted-foreground">
            {group.options.find((o) => o.id === selectedOptionId)?.label}
          </span>
        )}
      </p>
      <div className="flex flex-wrap gap-2">
        {group.options.map((option) => {
          const isSelected = option.id === selectedOptionId;
          if (isColor) {
            return (
              <button
                key={option.id}
                type="button"
                disabled={!option.inStock}
                onClick={() => onSelect(option.id)}
                title={option.label}
                className={cn(
                  "relative flex size-9 items-center justify-center rounded-full border-2 transition-all disabled:cursor-not-allowed disabled:opacity-40",
                  isSelected ? "border-primary" : "border-transparent hover:border-muted-foreground/30"
                )}
              >
                <span
                  className="size-7 rounded-full border border-black/10"
                  style={{ backgroundColor: option.hexColor }}
                />
                {isSelected && (
                  <Check className="absolute size-3.5 text-white mix-blend-difference" />
                )}
              </button>
            );
          }
          return (
            <button
              key={option.id}
              type="button"
              disabled={!option.inStock}
              onClick={() => onSelect(option.id)}
              className={cn(
                "min-w-10 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 disabled:line-through",
                isSelected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input text-foreground hover:border-primary/50"
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
