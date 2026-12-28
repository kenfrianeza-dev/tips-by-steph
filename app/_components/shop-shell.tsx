import Image from "next/image";
import Link from "next/link";
import { getAppSettings } from "@/lib/app-settings";

export async function ShopShell({ children }: { children: React.ReactNode }) {
  const settings = await getAppSettings();

  return (
    <div className="shop-theme min-h-dvh bg-background font-sans text-foreground scheme-light">
      <header>
        <div className="mx-auto flex pt-4 w-full max-w-lg items-center justify-center px-3 py-2.5 sm:px-4 sm:py-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Image
              src={settings.logo}
              alt=""
              width={40}
              height={40}
              className="size-9 rounded-full shadow-[0_6px_16px_-10px_rgba(51,11,11,0.35)] sm:size-10"
              priority
            />
            <span className="font-serif text-xl font-semibold tracking-tight text-espresso sm:text-2xl">
              {settings.appName}
            </span>
          </Link>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-lg flex-col gap-4 px-3 py-4 sm:px-4 sm:py-5">
        {children}
      </main>
      {settings.footerText ? (
        <footer className="mx-auto w-full max-w-lg px-3 pb-6 text-center text-xs text-muted-foreground sm:px-4">
          {settings.footerText}
        </footer>
      ) : null}
    </div>
  );
}
