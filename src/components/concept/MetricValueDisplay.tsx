import { cn } from "@/lib/utils";
import { formatMetricNumber } from "@/lib/formatMetric";
import type { NullableNumber } from "@/types/concept-inputs";

export type MetricUnit = "м²" | "шт." | "чел." | "эт." | "%";

interface MetricValueDisplayProps {
  value: NullableNumber;
  unit?: MetricUnit;
  decimals?: number;
  emptyText?: string;
  className?: string;
  valueClassName?: string;
}

export function MetricValueDisplay({
  value,
  unit,
  decimals = 0,
  emptyText = "Не указано",
  className,
  valueClassName,
}: MetricValueDisplayProps) {
  const formatted = formatMetricNumber(value, decimals);

  if (formatted === null) {
    return (
      <span
        className={cn(
          "inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500",
          className
        )}
      >
        {emptyText}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1 tabular-nums text-slate-900",
        className
      )}
    >
      <span className={cn("font-semibold", valueClassName)}>{formatted}</span>
      {unit && (
        <span className="text-xs font-normal text-slate-500">{unit}</span>
      )}
    </span>
  );
}