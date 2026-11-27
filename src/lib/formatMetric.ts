import type { NullableNumber } from "@/types/concept-inputs";

export function formatMetricNumber(
  value: NullableNumber,
  decimals = 0
): string | null {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return null;
  }

  return new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}