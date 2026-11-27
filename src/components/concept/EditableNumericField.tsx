import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MetricValueDisplay } from "./MetricValueDisplay";
import type { MetricUnit } from "./MetricValueDisplay";
import type { NullableNumber } from "@/types/concept-inputs";
import { cn } from "@/lib/utils";

interface EditableNumericFieldProps {
  id: string;
  label: string;
  value: NullableNumber;
  unit: MetricUnit;
  isEditing: boolean;
  onChange: (nextValue: NullableNumber) => void;
  step?: number;
  min?: number;
  decimals?: number;
  emptyText?: string;
  className?: string;
}

export function EditableNumericField({
  id,
  label,
  value,
  unit,
  isEditing,
  onChange,
  step = 1,
  min = 0,
  decimals = 0,
  emptyText = "Не указано",
  className,
}: EditableNumericFieldProps) {
  const handleInputChange = (raw: string) => {
    const trimmed = raw.trim();
    if (trimmed === "") {
      onChange(null);
      return;
    }
    const parsed = Number(trimmed.replace(",", "."));
    if (!Number.isNaN(parsed)) {
      onChange(parsed);
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-1.5 rounded-lg border border-slate-100 bg-slate-50/60 p-3",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <Label
          htmlFor={id}
          className="text-xs font-medium text-slate-600 cursor-pointer"
        >
          {label}
        </Label>
        <span className="text-[11px] font-medium text-slate-400">{unit}</span>
      </div>

      {isEditing ? (
        <Input
          id={id}
          type="number"
          step={step}
          min={min}
          value={value === null || value === undefined ? "" : String(value)}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder={emptyText}
          className="h-9 bg-white tabular-nums"
        />
      ) : (
        <div className="min-h-9 flex items-center text-sm">
          <MetricValueDisplay
            value={value}
            unit={unit}
            decimals={decimals}
            emptyText={emptyText}
            valueClassName="text-base"
          />
        </div>
      )}
    </div>
  );
}