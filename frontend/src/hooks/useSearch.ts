import { useCallback, useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { searchService } from "@/services";
import { useDebounce } from "@/hooks/useDebounce";

const HISTORY_KEY = "hb_search_history";
const MAX_HISTORY = 8;

export function useSearchHistory() {
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (raw) setHistory(JSON.parse(raw));
  }, []);

  const addToHistory = useCallback((term: string) => {
    setHistory((prev) => {
      const next = [term, ...prev.filter((t) => t.toLowerCase() !== term.toLowerCase())].slice(
        0,
        MAX_HISTORY
      );
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    window.localStorage.removeItem(HISTORY_KEY);
  }, []);

  return { history, addToHistory, clearHistory };
}

export function useSearchResults(query: string) {
  const debouncedQuery = useDebounce(query, 300);
  return useQuery({
    queryKey: QUERY_KEYS.search.query(debouncedQuery),
    queryFn: () => searchService.searchProducts(debouncedQuery),
    enabled: debouncedQuery.trim().length > 0,
  });
}

export function useSearchSuggestions(query: string) {
  const debouncedQuery = useDebounce(query, 200);
  return useQuery({
    queryKey: QUERY_KEYS.search.suggestions(debouncedQuery),
    queryFn: () => searchService.getSearchSuggestions(debouncedQuery),
    enabled: debouncedQuery.trim().length > 0,
  });
}

export { TRENDING_SEARCHES } from "@/services/search.service";
