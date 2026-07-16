"use client";

import { useState } from "react";
import { Tag, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface PromoCodeInputProps {
  label: string;
  placeholder?: string;
  onApply: (code: string) => void;
  isLoading?: boolean;
  applied?: { code: string; detail: string } | null;
  onRemove?: () => void;
}

export function PromoCodeInput({
  label,
  placeholder = "Enter code",
  onApply,
  isLoading,
  applied,
  onRemove,
}: PromoCodeInputProps) {
  const [value, setValue] = useState("");

  if (applied) {
    return (
      <div className="flex items-center justify-between rounded-lg border border-success/30 bg-success/5 px-3 py-2">
        <div className="flex items-center gap-2 text-sm">
          <Tag className="size-4 text-success" />
          <span className="font-medium text-foreground">{applied.code}</span>
          <span className="text-muted-foreground">{applied.detail}</span>
        </div>
        <Button type="button" variant="ghost" size="icon" className="size-6" onClick={onRemove}>
          <X className="size-3.5" />
        </Button>
      </div>
    );
  }

  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim()) onApply(value.trim());
      }}
    >
      <div className="flex-1">
        <label className="sr-only">{label}</label>
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
        />
      </div>
      <Button type="submit" variant="outline" disabled={!value.trim() || isLoading}>
        {isLoading ? "Applying..." : "Apply"}
      </Button>
    </form>
  );
}
