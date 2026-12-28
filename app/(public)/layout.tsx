import { ShopShell } from "@/app/_components/shop-shell";
import { getAppSettings } from "@/lib/app-settings";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getAppSettings();

  if (settings.maintenanceMode) {
    return (
      <ShopShell>
        <Card className="rounded-2xl border-border">
          <CardHeader className="gap-1 space-y-0 p-4 sm:px-6 sm:pt-5">
            <CardTitle className="font-serif text-2xl font-semibold tracking-tight">
              Booking is paused
            </CardTitle>
            <CardDescription className="text-sm leading-5">
              {settings.maintenanceMessage}
            </CardDescription>
          </CardHeader>
        </Card>
      </ShopShell>
    );
  }

  return <ShopShell>{children}</ShopShell>;
}
