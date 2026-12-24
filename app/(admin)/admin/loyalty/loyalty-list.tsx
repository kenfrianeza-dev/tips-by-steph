"use client";

import { Gift, Mail, Phone, QrCode, Stamp, User } from "lucide-react";
import { Badge } from "@/app/_components/ui/badge";
import { Card } from "@/app/_components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/app/_components/ui/empty";
import { Separator } from "@/app/_components/ui/separator";
import { InfoLine } from "@/app/(admin)/admin/_components/info-line";
import {
  SearchFilterBar,
  useListFilter,
  type FilterOption,
} from "@/app/(admin)/admin/_components/search-filter-bar";
import { LOYALTY_GOAL } from "@/lib/booking-rules";
import { LoyaltyTools } from "./loyalty-tools";

export type LoyaltyListItem = {
  id: string;
  name: string;
  phone: string;
  email: string;
  loyaltyPoints: number;
};

const STAMP_FILTERS: FilterOption[] = [
  { value: "all", label: "All customers" },
  { value: "ready", label: "Ready to redeem" },
  { value: "collecting", label: "Collecting stamps" },
];

function loyaltySearchValues(item: LoyaltyListItem) {
  return [item.name, item.phone, item.email, item.id, item.loyaltyPoints];
}

function loyaltyFilterValue(item: LoyaltyListItem) {
  return item.loyaltyPoints >= LOYALTY_GOAL ? "ready" : "collecting";
}

export function LoyaltyList({ items }: { items: LoyaltyListItem[] }) {
  const { query, setQuery, filter, setFilter, filtered } = useListFilter(
    items,
    loyaltySearchValues,
    loyaltyFilterValue,
  );

  if (items.length === 0) {
    return (
      <Empty className="border border-border">
        <EmptyHeader>
          <EmptyTitle>No customers yet</EmptyTitle>
          <EmptyDescription>Customers will show up here after they book.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <SearchFilterBar
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search customers"
        filter={filter}
        onFilterChange={setFilter}
        filterOptions={STAMP_FILTERS}
        filterAriaLabel="Filter by stamps"
      />
      {filtered.length === 0 ? (
        <Empty className="border border-border">
          <EmptyHeader>
            <EmptyTitle>No matching customers</EmptyTitle>
            <EmptyDescription>Try a different name, phone, or stamp filter.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((customer) => {
            const ready = customer.loyaltyPoints >= LOYALTY_GOAL;
            return (
              <li key={customer.id}>
                <Card className="flex h-full flex-col gap-2 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <User className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                        <p className="shrink-0 truncate text-sm font-medium leading-5">
                          {customer.name}
                        </p>
                        <p
                          className="min-w-0 truncate font-mono text-xs text-muted-foreground hover:underline active:underline"
                          title={customer.id}
                        >
                          ({customer.id.substring(0, 16)}...)
                        </p>
                      </div>
                      <InfoLine icon={Phone} className="text-sm leading-4">
                        {customer.phone}
                      </InfoLine>
                      <InfoLine icon={Mail} className="text-sm leading-4">
                        {customer.email}
                      </InfoLine>
                      <InfoLine icon={Stamp} className="text-sm leading-4">
                        {customer.loyaltyPoints}/{LOYALTY_GOAL} stamps
                      </InfoLine>
                    </div>
                    <Badge variant={ready ? "active" : "secondary"}>
                      {ready ? "READY" : "COLLECTING"}
                    </Badge>
                  </div>
                  <InfoLine icon={Gift} className="text-xs leading-4 text-muted-foreground">
                    {ready ? "Ready to redeem a reward" : "Collecting stamps toward a reward"}
                  </InfoLine>
                  <Separator className="my-1" />
                  <InfoLine icon={QrCode} className="text-sm font-medium leading-4">
                    Loyalty card:
                  </InfoLine>
                  <LoyaltyTools customerId={customer.id} />
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
