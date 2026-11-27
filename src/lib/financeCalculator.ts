import type {
  CashFlowPeriodResult,
  CashFlowPeriodShare,
  ConceptTep,
  FinancialCalculationResult,
  FinancialParameters,
} from "@/types/finance";

function toSafeNumber(value: number | null | undefined): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return 0;
  }
  return value;
}

function roundTo2(value: number): number {
  return Math.round(value * 100) / 100;
}



export function buildDefaultCashFlowShares(
  durationYears: number
): CashFlowPeriodShare[] {
  const yearsCount = Math.max(1, Math.floor(toSafeNumber(durationYears)));
  const baseShare = Math.floor((100 / yearsCount) * 100) / 100;
  let accumulated = 0;

  return Array.from({ length: yearsCount }, (_, index) => {
    const periodNumber = index + 1;
    const isLast = index === yearsCount - 1;
    const share = isLast ? roundTo2(100 - accumulated) : baseShare;
    accumulated = roundTo2(accumulated + share);

    return {
      periodNumber,
      label: `Год ${periodNumber}`,
      costSharePercent: share,
      revenueSharePercent: share,
    };
  });
}


 
export function calculateFinancialModel(
  tep: ConceptTep,
  params: FinancialParameters
): FinancialCalculationResult {
  const residentialArea = toSafeNumber(tep.residentialAreaSqm);
  const commercialArea = toSafeNumber(tep.commercialAreaSqm);
  const parkingSpaces = toSafeNumber(tep.parkingSpacesCount);

  const coeff =
    toSafeNumber(tep.constructionAreaCoefficient) > 0
      ? toSafeNumber(tep.constructionAreaCoefficient)
      : 1;

  // 1. Строительная площадь жилья и коммерции
  const residentialConstructionAreaSqm = tep.useConstructionCoefficient
    ? residentialArea * coeff
    : toSafeNumber(tep.residentialConstructionAreaSqm ?? residentialArea);

  const commercialConstructionAreaSqm = tep.useConstructionCoefficient
    ? commercialArea * coeff
    : toSafeNumber(tep.commercialConstructionAreaSqm ?? commercialArea);

  // 2. Затраты по статьям
  const residentialConstructionCost =
    residentialConstructionAreaSqm *
    toSafeNumber(params.residentialConstructionCostPerSqm);

  const commercialConstructionCost =
    commercialConstructionAreaSqm *
    toSafeNumber(params.commercialConstructionCostPerSqm);

  const parkingConstructionCost =
    parkingSpaces * toSafeNumber(params.parkingCostPerSpace);

  const landCost = toSafeNumber(params.landCost);
  const additionalCosts = toSafeNumber(params.additionalCosts);

  const totalCosts =
    residentialConstructionCost +
    commercialConstructionCost +
    parkingConstructionCost +
    landCost +
    additionalCosts;

 
  const residentialRevenue =
    residentialArea * toSafeNumber(params.residentialSalePricePerSqm);

  const commercialRevenue =
    commercialArea * toSafeNumber(params.commercialSalePricePerSqm);

  const parkingRevenue =
    parkingSpaces * toSafeNumber(params.parkingSalePricePerSpace);

  const totalRevenue = residentialRevenue + commercialRevenue + parkingRevenue;

 
  const profit = totalRevenue - totalCosts;

  const roiPercent = totalCosts > 0 ? (profit / totalCosts) * 100 : null;

  const profitMarginPercent =
    totalRevenue > 0 ? (profit / totalRevenue) * 100 : null;

 
  const shares =
    params.cashFlowShares.length > 0
      ? params.cashFlowShares
      : buildDefaultCashFlowShares(params.durationYears || 1);

  let cumulativeCashFlow = 0;

  const cashFlows: CashFlowPeriodResult[] = shares.map((item) => {
    const costShare = toSafeNumber(item.costSharePercent);
    const revenueShare = toSafeNumber(item.revenueSharePercent);

    const costs = totalCosts * (costShare / 100);
    const revenue = totalRevenue * (revenueShare / 100);
    const netCashFlow = revenue - costs;
    cumulativeCashFlow += netCashFlow;

    return {
      periodNumber: item.periodNumber,
      label: item.label,
      costSharePercent: costShare,
      revenueSharePercent: revenueShare,
      costs,
      revenue,
      netCashFlow,
      cumulativeCashFlow,
    };
  });

  return {
    residentialConstructionAreaSqm,
    commercialConstructionAreaSqm,
    residentialConstructionCost,
    commercialConstructionCost,
    parkingConstructionCost,
    landCost,
    additionalCosts,
    totalCosts,
    residentialRevenue,
    commercialRevenue,
    parkingRevenue,
    totalRevenue,
    profit,
    roiPercent,
    profitMarginPercent,
    cashFlows,
  };
}