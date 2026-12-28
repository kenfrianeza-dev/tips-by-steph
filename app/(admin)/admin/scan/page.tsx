import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { LoyaltyPolicy } from "@/domain/loyalty/loyalty.policy";
import { ScanDesk } from "./scan-desk";

export const dynamic = "force-dynamic";

export default async function ScanPage() {
  const session = await verifySession();
  if (!session) redirect("/");
  if (!LoyaltyPolicy.viewScan(session.permissions)) redirect("/unauthorized");

  return <ScanDesk />;
}
