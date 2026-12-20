import { Card, CardContent, CardHeader } from "@/app/_components/ui/card";
import { Skeleton } from "@/app/_components/ui/skeleton";
import { ShopShell } from "@/app/_components/shop-shell";

export default function StatusLoading() {
  return (
    <ShopShell>
      <Card className="rounded-2xl border-border">
        <CardHeader className="gap-3 p-4 sm:p-6">
          <Skeleton className="h-6 w-40 rounded-full" />
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-56" />
        </CardHeader>
        <CardContent className="flex flex-col gap-3 p-4 pt-0 sm:p-6 sm:pt-0">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-5 w-32" />
        </CardContent>
      </Card>
    </ShopShell>
  );
}
