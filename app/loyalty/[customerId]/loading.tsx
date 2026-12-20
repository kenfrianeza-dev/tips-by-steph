import { Card, CardContent, CardHeader } from "@/app/_components/ui/card";
import { Skeleton } from "@/app/_components/ui/skeleton";
import { ShopShell } from "@/app/_components/shop-shell";

export default function LoyaltyLoading() {
  return (
    <ShopShell>
      <Card className="rounded-2xl border-border">
        <CardHeader className="gap-3 p-4 sm:p-6">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent className="flex flex-col gap-4 p-4 pt-0 sm:p-6 sm:pt-0">
          <div className="grid grid-cols-5 gap-3">
            {Array.from({ length: 10 }, (_, index) => (
              <Skeleton key={index} className="aspect-square rounded-full" />
            ))}
          </div>
          <Skeleton className="mx-auto size-[220px]" />
          <Skeleton className="h-11 w-full" />
        </CardContent>
      </Card>
    </ShopShell>
  );
}
