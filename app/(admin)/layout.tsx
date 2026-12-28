import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AppSidebar } from "@/app/_components/navigation";
import { DynamicBreadcrumbs } from "@/app/_components/header";
import { getAuthContext } from "@/lib/auth-context";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/app/_components/ui/sidebar";
import { getAppSettings } from "@/lib/app-settings";
import { SessionExpiryGuard } from "@/app/(admin)/_components/session-expiry-guard";
import { SIGNING_OUT_COOKIE } from "@/lib/session-expiry";

const AdminLayout = async ({ children }: { children: React.ReactNode }) => {
  const auth = await getAuthContext();
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  if (!auth || !auth.user) {
    if (cookieStore.get(SIGNING_OUT_COOKIE)?.value === "1") {
      redirect("/login");
    }
    return (
      <div className="flex min-h-svh items-center justify-center bg-background">
        <SessionExpiryGuard initiallyExpired />
      </div>
    );
  }

  const { user, permissions } = auth;

  const sidebarUser = {
    name: `${user.firstName} ${user.lastName}`,
    email: user.email,
    avatar: "", // Placeholder or default avatar
  }

  const settings = await getAppSettings();

  return (
    <SidebarProvider defaultOpen={defaultOpen} className="h-svh overflow-hidden">
      <AppSidebar
        user={sidebarUser}
        permissions={permissions}
        appName={settings.appName}
        appNameShort={settings.appNameShort}
        logo={settings.logo}
      />
      <SidebarInset className="overflow-hidden">
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 px-4 border-b border-b-accent">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <DynamicBreadcrumbs />
          </div>
        </header>
        <SessionExpiryGuard />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
};

export default AdminLayout;