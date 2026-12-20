import { Badge } from "@/app/_components/ui/badge";
import { cn } from "@/app/utils";

const STEPS = [
  { id: 1, label: "Time" },
  { id: 2, label: "Details" },
  { id: 3, label: "Confirm" },
] as const;

export function BookingProgress({ step }: { step: 1 | 2 | 3 }) {
  return (
    <ol className="flex items-center gap-2" aria-label="Booking progress">
      {STEPS.map((item, index) => {
        const current = item.id === step;
        const complete = item.id < step;
        return (
          <li key={item.id} className="flex min-w-0 flex-1 items-center gap-2">
            <Badge
              variant={current ? "default" : complete ? "secondary" : "outline"}
              className={cn(
                "h-7 min-w-0 flex-1 justify-center px-2 py-0 text-xs font-medium normal-case tracking-normal",
                current && "shadow-sm",
              )}
            >
              {item.id}. {item.label}
            </Badge>
            {index < STEPS.length - 1 ? (
              <span className="sr-only">then</span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
