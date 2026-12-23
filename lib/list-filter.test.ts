import { describe, expect, it } from "vitest";
import { ALL_FILTER, filterItems, matchesQuery } from "./list-filter";

const rows = [
  { name: "Ana Cruz", phone: "09171234567", status: "PENDING" },
  { name: "Ben Santos", phone: "09180001111", status: "APPROVED" },
  { name: "Cara Lim", phone: "09190002222", status: "DECLINED" },
];

describe("list filter", () => {
  it("matches any searchable field, ignoring case and surrounding space", () => {
    expect(matchesQuery("  ANA  ", ["Ana Cruz", "09171234567"])).toBe(true);
    expect(matchesQuery("8000", ["Ben Santos", "09180001111"])).toBe(true);
    expect(matchesQuery("missing", ["Ana Cruz"])).toBe(false);
    expect(matchesQuery("   ", ["Ana Cruz"])).toBe(true);
  });

  it("applies search and filter together", () => {
    const pendingAna = filterItems(
      rows,
      "ana",
      "PENDING",
      (row) => [row.name, row.phone],
      (row) => row.status,
    );
    expect(pendingAna).toEqual([rows[0]]);

    const approved = filterItems(
      rows,
      "",
      "APPROVED",
      (row) => [row.name, row.phone],
      (row) => row.status,
    );
    expect(approved).toEqual([rows[1]]);

    const all = filterItems(
      rows,
      "",
      ALL_FILTER,
      (row) => [row.name, row.phone],
      (row) => row.status,
    );
    expect(all).toHaveLength(3);
  });
});
