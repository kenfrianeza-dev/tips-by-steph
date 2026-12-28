"use client";

import {
  CalendarClock,
  ImageIcon,
  Mail,
  Phone,
  Sparkles,
  User,
} from "lucide-react";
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
import { ProofPreview } from "./proof-preview";
import { ReservationActions } from "./reservation-actions";

export type ReservationListItem = {
  id: string;
  status: string;
  service: string;
  customer: {
    id: string;
    name: string;
    phone: string;
    email: string;
  };
  scheduleLabel: string;
  createdLabel: string;
  proofUrl: string | null;
};

const STATUS_FILTERS: FilterOption[] = [
  { value: "all", label: "All statuses" },
  { value: "PENDING", label: "Pending" },
  { value: "APPROVED", label: "Approved" },
  { value: "DECLINED", label: "Declined" },
];

function statusVariant(status: string) {
  if (status === "APPROVED") return "active" as const;
  if (status === "DECLINED") return "destructive" as const;
  return "secondary" as const;
}

function reservationSearchValues(item: ReservationListItem) {
  return [
    item.customer.name,
    item.customer.phone,
    item.customer.email,
    item.customer.id,
    item.service,
    item.id,
    item.status,
  ];
}

function reservationFilterValue(item: ReservationListItem) {
  return item.status;
}

export function ReservationsList({ items }: { items: ReservationListItem[] }) {
  const { query, setQuery, filter, setFilter, filtered } = useListFilter(
    items,
    reservationSearchValues,
    reservationFilterValue,
  );

  if (items.length === 0) {
    return (
      <Empty className="border border-border">
        <EmptyHeader>
          <EmptyTitle>No bookings yet</EmptyTitle>
          <EmptyDescription>New requests will show up here for review.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <SearchFilterBar
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search reservations"
        filter={filter}
        onFilterChange={setFilter}
        filterOptions={STATUS_FILTERS}
        filterAriaLabel="Filter by status"
      />
      {filtered.length === 0 ? (
        <Empty className="border border-border">
          <EmptyHeader>
            <EmptyTitle>No matching reservations</EmptyTitle>
            <EmptyDescription>Try a different name, phone, or status.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((reservation) => (
            <li key={reservation.id}>
              <Card className="flex h-full flex-col gap-2 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <User className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                      <p className="shrink-0 truncate text-sm font-medium leading-5">
                        {reservation.customer.name}
                      </p>
                      <p
                        className="min-w-0 truncate font-mono text-xs text-muted-foreground hover:underline active:underline"
                        title={reservation.customer.id}
                      >
                        ({reservation.customer.id.substring(0, 16)}...)
                      </p>
                    </div>
                    <InfoLine icon={Phone} className="text-sm leading-4">
                      {reservation.customer.phone}
                    </InfoLine>
                    <InfoLine icon={Mail} className="text-sm leading-4">
                      {reservation.customer.email}
                    </InfoLine>
                    <InfoLine icon={Sparkles} className="text-sm leading-4">
                      {reservation.service}
                    </InfoLine>
                  </div>
                  <Badge variant={statusVariant(reservation.status)}>
                    {reservation.status}
                  </Badge>
                </div>
                <InfoLine icon={CalendarClock} wrap className="text-xs leading-4 text-muted-foreground">
                  {reservation.scheduleLabel}
                </InfoLine>
                <InfoLine icon={CalendarClock} className="text-xs leading-4 text-muted-foreground">
                  {reservation.createdLabel}
                </InfoLine>
                <Separator className="my-1" />
                <InfoLine icon={ImageIcon} className="text-sm font-medium leading-4">
                  Proof of payment screenshot:
                </InfoLine>
                {reservation.proofUrl ? (
                  <ProofPreview
                    src={reservation.proofUrl}
                    customerName={reservation.customer.name}
                  />
                ) : (
                  <div className="overflow-hidden sm:max-w-3xl sm:min-h-32 bg-foreground/5 p-2 rounded-md flex items-center justify-center">
                    <p className="text-center text-xs text-muted-foreground">Proof unavailable</p>
                  </div>
                )}
                {reservation.status === "PENDING" ? (
                  <ReservationActions id={reservation.id} status={reservation.status} />
                ) : null}
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
