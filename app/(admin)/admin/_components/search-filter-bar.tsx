"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/app/_components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { ALL_FILTER, filterItems } from "@/lib/list-filter";

export type FilterOption = { value: string; label: string };

export function useListFilter<T>(
  items: T[],
  getSearchValues: (item: T) => Array<string | number | null | undefined>,
  getFilterValue: (item: T) => string,
) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(ALL_FILTER);
  const filtered = useMemo(
    () => filterItems(items, query, filter, getSearchValues, getFilterValue),
    [items, query, filter, getSearchValues, getFilterValue],
  );

  return { query, setQuery, filter, setFilter, filtered };
}

export function SearchFilterBar({
  query,
  onQueryChange,
  searchPlaceholder,
  filter,
  onFilterChange,
  filterOptions,
  filterAriaLabel,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  searchPlaceholder: string;
  filter: string;
  onFilterChange: (value: string) => void;
  filterOptions: FilterOption[];
  filterAriaLabel: string;
}) {
  return (
    <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center">
      <div className="relative w-full sm:max-w-md">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="h-9 pl-8"
        />
      </div>
      <Select value={filter} onValueChange={onFilterChange}>
        <SelectTrigger className="w-full sm:w-48" aria-label={filterAriaLabel}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {filterOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
