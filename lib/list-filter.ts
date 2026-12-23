export const ALL_FILTER = "all";

export function matchesQuery(
  query: string,
  values: Array<string | number | null | undefined>,
) {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return values.some((value) =>
    String(value ?? "")
      .toLowerCase()
      .includes(needle),
  );
}

export function filterItems<T>(
  items: T[],
  query: string,
  filter: string,
  getSearchValues: (item: T) => Array<string | number | null | undefined>,
  getFilterValue: (item: T) => string,
) {
  return items.filter((item) => {
    if (filter !== ALL_FILTER && getFilterValue(item) !== filter) return false;
    return matchesQuery(query, getSearchValues(item));
  });
}
