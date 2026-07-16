"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, X, TrendingUp, History } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverAnchor } from "@/components/ui/popover";
import { useSearchSuggestions, useSearchHistory, TRENDING_SEARCHES } from "@/hooks/useSearch";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

interface SearchBoxProps {
  className?: string;
  placeholder?: string;
  autoFocus?: boolean;
}

export function SearchBox({ className, placeholder = "Search products, brands, categories...", autoFocus }: SearchBoxProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { data: suggestions = [] } = useSearchSuggestions(query);
  const { history, addToHistory, clearHistory } = useSearchHistory();

  const submitSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    addToHistory(trimmed);
    setIsOpen(false);
    inputRef.current?.blur();
    router.push(`${ROUTES.search}?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverAnchor asChild>
        <form
          className={cn("relative w-full", className)}
          onSubmit={(e) => {
            e.preventDefault();
            submitSearch(query);
          }}
        >
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={inputRef}
            value={query}
            autoFocus={autoFocus}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder={placeholder}
            className="pl-9 pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
        </form>
      </PopoverAnchor>
      <PopoverContent
        align="start"
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="w-[--radix-popover-trigger-width] p-0"
      >
        <div className="max-h-96 overflow-y-auto p-2">
          {query.trim() ? (
            suggestions.length > 0 ? (
              <ul className="flex flex-col">
                {suggestions.map((s) => (
                  <li key={`${s.type}-${s.id}`}>
                    <Link
                      href={
                        s.type === "product"
                          ? ROUTES.product(s.slug)
                          : s.type === "category"
                            ? ROUTES.category(s.slug)
                            : s.type === "brand"
                              ? ROUTES.brand(s.slug)
                              : `${ROUTES.search}?q=${encodeURIComponent(s.label)}`
                      }
                      onClick={() => {
                        addToHistory(s.label);
                        setIsOpen(false);
                      }}
                      className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-accent"
                    >
                      {s.imageUrl && (
                        <span className="relative size-8 shrink-0 overflow-hidden rounded-md bg-muted">
                          <Image src={s.imageUrl} alt="" fill sizes="32px" className="object-cover" />
                        </span>
                      )}
                      <span className="flex-1 truncate">{s.label}</span>
                      <span className="text-xs text-muted-foreground capitalize">{s.type}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-2 py-6 text-center text-sm text-muted-foreground">
                No matches for &ldquo;{query}&rdquo;
              </p>
            )
          ) : (
            <div className="flex flex-col gap-4 p-2">
              {history.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                      <History className="size-3.5" /> Recent Searches
                    </p>
                    <button
                      type="button"
                      onClick={clearHistory}
                      className="text-xs text-muted-foreground hover:text-foreground"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {history.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => submitSearch(term)}
                        className="rounded-full bg-muted px-3 py-1 text-xs text-foreground hover:bg-accent"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <TrendingUp className="size-3.5" /> Trending Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {TRENDING_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => submitSearch(term)}
                      className="rounded-full bg-muted px-3 py-1 text-xs text-foreground hover:bg-accent"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
