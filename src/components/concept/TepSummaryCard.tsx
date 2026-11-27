import type { ComponentType } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MetricValueDisplay, type MetricUnit } from "./MetricValueDisplay";
import type { NullableNumber } from "@/types/concept-inputs";

interface TepSummaryCardProps {
  title: string;
  value: NullableNumber;
  unit?: MetricUnit;
  decimals?: number;
  hint?: string;
  icon: ComponentType<{ className?: string }>;
}

export function TepSummaryCard({
  title,
  value,
  unit,
  decimals = 0,
  hint,
  icon: Icon,
}: TepSummaryCardProps) {
  return (
    <Card className="border-slate-200 bg-white shadow-2xs transition-colors hover:border-slate-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-xs font-medium text-slate-500">
          {title}
        </CardTitle>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <MetricValueDisplay
          value={value}
          unit={unit}
          decimals={decimals}
          valueClassName="text-xl sm:text-2xl font-semibold"
        />
        {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
      </CardContent>
    </Card>
  );
}