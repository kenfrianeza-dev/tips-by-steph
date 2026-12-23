import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/app/utils";

export function InfoLine({
  icon: Icon,
  children,
  className,
  title,
  wrap = false,
}: {
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
  title?: string;
  wrap?: boolean;
}) {
  return (
    <p
      className={cn("flex min-w-0 gap-1.5", wrap ? "items-start" : "items-center", className)}
      title={title}
    >
      <Icon className="mt-px size-3.5 shrink-0 text-muted-foreground" aria-hidden />
      <span className={cn("min-w-0", wrap ? "whitespace-normal" : "truncate")}>{children}</span>
    </p>
  );
}
