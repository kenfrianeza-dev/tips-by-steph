"use client";

import { useEffect, useMemo, useState } from "react";
import { useFormStatus } from "react-dom";
import { ChevronLeftIcon, ChevronRightIcon, Trash2Icon, XIcon } from "lucide-react";
import { formatSlotDate, formatSlotTime } from "@/lib/booking-rules";
import { Badge } from "@/app/_components/ui/badge";
import { Button } from "@/app/_components/ui/button";
import { Checkbox } from "@/app/_components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/_components/ui/dialog";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/app/_components/ui/empty";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/app/_components/ui/field";
import { ScrollArea } from "@/app/_components/ui/scroll-area";
import { Spinner } from "@/app/_components/ui/spinner";
import { deleteAllSlots, deleteSlot } from "./actions";
import { slotHasBooking } from "./slot-delete";

const PAGE_SIZE = 8;

export type PublishedSlot = {
  id: string;
  date: string;
  time: string;
  booked: number;
  capacity: number;
  pending: number;
};

function slotLabel(slot: PublishedSlot) {
  return `${formatSlotDate(new Date(slot.date))} · ${formatSlotTime(slot.time)}`;
}

function ConfirmSubmit({
  disabled,
  children,
}: {
  disabled?: boolean;
  children: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="destructive"
      className="w-full sm:w-auto"
      disabled={pending || disabled}
    >
      {pending ? <Spinner data-icon="inline-start" /> : <Trash2Icon data-icon="inline-start" />}
      {children}
    </Button>
  );
}

function DeleteSubmit() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="outline" className="w-full sm:w-auto" disabled={pending}>
      {pending ? <Spinner data-icon="inline-start" /> : <Trash2Icon data-icon="inline-start" />}
      Delete
    </Button>
  );
}

function SlotBadges({ slot }: { slot: PublishedSlot }) {
  return (
    <div className="flex min-w-0 flex-wrap gap-2">
      <Badge variant="outline" className="normal-case tracking-normal">
        {slot.booked}/{slot.capacity} booked
      </Badge>
      {slot.pending > 0 ? (
        <Badge variant="secondary" className="normal-case tracking-normal">
          {slot.pending} waiting for payment
        </Badge>
      ) : null}
    </div>
  );
}

export function PublishedTimes({ slots }: { slots: PublishedSlot[] }) {
  const [page, setPage] = useState(1);
  const [bookedSlot, setBookedSlot] = useState<PublishedSlot | null>(null);
  const [deleteAllOpen, setDeleteAllOpen] = useState(false);
  const [checkedBooked, setCheckedBooked] = useState<Set<string>>(new Set());
  const slotIds = slots.map((slot) => slot.id).join(",");

  const pageCount = Math.max(1, Math.ceil(slots.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = useMemo(
    () => slots.slice(start, start + PAGE_SIZE),
    [slots, start],
  );
  const bookedSlots = useMemo(() => slots.filter(slotHasBooking), [slots]);
  const allBookedChecked =
    bookedSlots.length > 0 && bookedSlots.every((slot) => checkedBooked.has(slot.id));
  const someBookedChecked = bookedSlots.some((slot) => checkedBooked.has(slot.id));
  const deleteAllCount =
    slots.length - bookedSlots.length + checkedBooked.size;

  function openDeleteAll() {
    setCheckedBooked(new Set());
    setDeleteAllOpen(true);
  }

  function toggleBooked(id: string, checked: boolean) {
    setCheckedBooked((current) => {
      const next = new Set(current);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  useEffect(() => {
    setDeleteAllOpen(false);
    setBookedSlot(null);
  }, [slotIds]);

  return (
    <div className="flex min-w-0 flex-col gap-3">
      {slots.length === 0 ? (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyTitle>No times published yet</EmptyTitle>
            <EmptyDescription>Open a date range above to fill the booking calendar.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-5 text-muted-foreground">
          {`${slots.length} published time${slots.length === 1 ? "" : "s"}`}
        </p>
        <Button
          type="button"
          variant="destructive"
          className="w-full sm:w-auto"
          onClick={openDeleteAll}
        >
          <Trash2Icon data-icon="inline-start" />
          Delete all
        </Button>
      </div>
      <ul className="flex min-w-0 flex-col gap-2">
        {visible.map((slot) => {
          const booked = slotHasBooking(slot);
          return (
            <li
              key={slot.id}
              className="flex min-w-0 flex-col gap-3 rounded-xl border px-3 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm leading-5">
                <p className="truncate font-medium leading-5">{slotLabel(slot)}</p>
                <SlotBadges slot={slot} />
              </div>
              {booked ? (
                <Button
                  type="button"
                  variant="outline"
                  className="w-full shrink-0 sm:w-auto"
                  onClick={() => setBookedSlot(slot)}
                >
                  <Trash2Icon data-icon="inline-start" />
                  Delete
                </Button>
              ) : (
                <form action={deleteSlot} className="w-full shrink-0 sm:w-auto">
                  <input type="hidden" name="id" value={slot.id} />
                  <DeleteSubmit />
                </form>
              )}
            </li>
          );
        })}
      </ul>
      {pageCount > 1 ? (
        <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-5 text-muted-foreground">
            {start + 1}–{Math.min(start + PAGE_SIZE, slots.length)} of {slots.length}
          </p>
          <div className="flex min-w-0 gap-2">
            <Button
              type="button"
              variant="outline"
              className="min-w-0 flex-1 sm:flex-none"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
            >
              <ChevronLeftIcon data-icon="inline-start" />
              Previous
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-w-0 flex-1 sm:flex-none"
              disabled={currentPage === pageCount}
              onClick={() => setPage(currentPage + 1)}
            >
              Next
              <ChevronRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </div>
      ) : null}
        </>
      )}

      <Dialog
        open={bookedSlot !== null}
        onOpenChange={(open) => {
          if (!open) setBookedSlot(null);
        }}
      >
        <DialogContent className="flex max-h-[min(90dvh,36rem)] w-full flex-col gap-4 overflow-hidden">
          <DialogHeader className="min-w-0 pr-6">
            <DialogTitle>Delete this booked time?</DialogTitle>
            <DialogDescription>
              This time already has a booking. Deleting it also removes the reservation.
            </DialogDescription>
          </DialogHeader>
          {bookedSlot ? (
            <div className="flex min-w-0 flex-col gap-1.5 rounded-lg border p-3">
              <p className="truncate text-sm font-medium leading-5">{slotLabel(bookedSlot)}</p>
              <SlotBadges slot={bookedSlot} />
            </div>
          ) : null}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setBookedSlot(null)}
            >
              <XIcon data-icon="inline-start" />
              Cancel
            </Button>
            <form className="w-full sm:w-auto" action={deleteSlot}>
              <input type="hidden" name="id" value={bookedSlot?.id ?? ""} />
              <input type="hidden" name="confirmBookings" value="1" />
              <ConfirmSubmit disabled={!bookedSlot}>Delete time</ConfirmSubmit>
            </form>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={deleteAllOpen}
        onOpenChange={setDeleteAllOpen}
      >
        <DialogContent className="flex max-h-[min(90dvh,36rem)] w-full flex-col gap-4 overflow-hidden">
          <DialogHeader className="min-w-0 pr-6">
            <DialogTitle>Delete all published times?</DialogTitle>
            <DialogDescription>
              Unbooked times are removed. Check a booked time to delete it too. Booked times stay unchecked by default.
            </DialogDescription>
          </DialogHeader>
          {bookedSlots.length > 0 ? (
            <FieldSet className="min-h-0 min-w-0 gap-3">
              <FieldLegend variant="label">Already booked</FieldLegend>
              <Field orientation="horizontal">
                <Checkbox
                  id="delete-all-booked"
                  checked={allBookedChecked ? true : someBookedChecked ? "indeterminate" : false}
                  onCheckedChange={(checked) =>
                    setCheckedBooked(
                      checked === true ? new Set(bookedSlots.map((slot) => slot.id)) : new Set(),
                    )
                  }
                />
                <FieldLabel htmlFor="delete-all-booked" className="font-normal leading-5">
                  {allBookedChecked ? "Uncheck all" : "Check all"}
                </FieldLabel>
              </Field>
              <ScrollArea className="h-48 min-w-0 rounded-md border">
                <FieldGroup className="gap-3 p-3">
                  {bookedSlots.map((slot) => (
                    <Field key={slot.id} orientation="horizontal" className="min-w-0 items-start">
                      <Checkbox
                        id={`delete-booked-${slot.id}`}
                        checked={checkedBooked.has(slot.id)}
                        onCheckedChange={(checked) => toggleBooked(slot.id, checked === true)}
                      />
                      <FieldLabel
                        htmlFor={`delete-booked-${slot.id}`}
                        className="min-w-0 flex-1 flex-col items-start gap-1.5 font-normal"
                      >
                        <span className="truncate leading-5">{slotLabel(slot)}</span>
                        <SlotBadges slot={slot} />
                      </FieldLabel>
                    </Field>
                  ))}
                </FieldGroup>
              </ScrollArea>
            </FieldSet>
          ) : null}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteAllOpen(false)}
            >
              <XIcon data-icon="inline-start" />
              Cancel
            </Button>
            <form className="w-full sm:w-auto" action={deleteAllSlots}>
              {[...checkedBooked].map((id) => (
                <input key={id} type="hidden" name="bookedId" value={id} />
              ))}
              <ConfirmSubmit disabled={deleteAllCount === 0}>
                {deleteAllCount === 0
                  ? "Nothing selected"
                  : `Delete ${deleteAllCount} time${deleteAllCount === 1 ? "" : "s"}`}
              </ConfirmSubmit>
            </form>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
