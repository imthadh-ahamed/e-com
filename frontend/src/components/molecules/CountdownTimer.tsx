"use client";

import { useCountdown } from "@/hooks/useCountdown";
import { cn } from "@/lib/utils";

function TimeBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-foreground px-2 text-sm font-bold text-background tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-1 text-[10px] text-muted-foreground uppercase">{label}</span>
    </div>
  );
}

export function CountdownTimer({ targetDate, className }: { targetDate: string; className?: string }) {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetDate);

  if (isExpired) {
    return <span className={cn("text-sm font-medium text-muted-foreground", className)}>Deal ended</span>;
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {days > 0 && <TimeBlock value={days} label="Days" />}
      <TimeBlock value={hours} label="Hrs" />
      <TimeBlock value={minutes} label="Min" />
      <TimeBlock value={seconds} label="Sec" />
    </div>
  );
}
