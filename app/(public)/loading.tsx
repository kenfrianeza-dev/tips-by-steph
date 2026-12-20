import { Card, CardContent, CardHeader } from "@/app/_components/ui/card";
import { Skeleton } from "@/app/_components/ui/skeleton";

export default function PublicBookingLoading() {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex gap-2">
        <Skeleton className="h-7 flex-1 rounded-full" />
        <Skeleton className="h-7 flex-1 rounded-full" />
        <Skeleton className="h-7 flex-1 rounded-full" />
      </div>
      <Card className="rounded-2xl border-border">
        <CardHeader className="gap-3 p-4 sm:p-6">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-full" />
        </CardHeader>
        <CardContent className="flex flex-col gap-3 p-4 pt-0 sm:p-6 sm:pt-0">
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-64 w-full rounded-xl" />
          <div className="grid grid-cols-2 gap-2">
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
