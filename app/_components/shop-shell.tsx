import Link from "next/link";

export function ShopShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex h-14 w-full max-w-md items-center px-4">
          <Link href="/" className="text-base font-semibold">
            Tips by Steph
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-md px-4 py-6">{children}</main>
    </div>
  );
}
