import { ShopShell } from "@/app/_components/shop-shell";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <ShopShell>{children}</ShopShell>;
}
