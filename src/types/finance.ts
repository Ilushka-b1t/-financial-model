export interface ConceptTep {
  residentialAreaSqm: number;
  commercialAreaSqm: number;
  residentsCount: number;
  parkingSpacesCount: number;
  buildingsCount: number;
  maxFloors: number;
  socialSpacesSqm: number;
  kindergartenPlaces?: number;
  schoolPlaces?: number;

  useConstructionCoefficient: boolean;
  constructionAreaCoefficient: number;
  residentialConstructionAreaSqm?: number;
  commercialConstructionAreaSqm?: number;
}

export interface CashFlowPeriodShare {
  periodNumber: number;
  label: string;
  costSharePercent: number;
  revenueSharePercent: number;
}

export interface FinancialParameters {
  residentialConstructionCostPerSqm: number;
  commercialConstructionCostPerSqm: number;
  parkingCostPerSpace: number;

  residentialSalePricePerSqm: number;
  commercialSalePricePerSqm: number;
  parkingSalePricePerSpace: number;

  landCost: number;
  additionalCosts: number;
  durationYears: number;

  cashFlowShares: CashFlowPeriodShare[];
}

export interface CashFlowPeriodResult {
  periodNumber: number;
  label: string;
  costSharePercent: number;
  revenueSharePercent: number;
  costs: number;
  revenue: number;
  netCashFlow: number;
  cumulativeCashFlow: number;
}

export interface FinancialCalculationResult {
  residentialConstructionAreaSqm: number;
  commercialConstructionAreaSqm: number;

  residentialConstructionCost: number;
  commercialConstructionCost: number;
  parkingConstructionCost: number;
  landCost: number;
  additionalCosts: number;
  totalCosts: number;

  residentialRevenue: number;
  commercialRevenue: number;
  parkingRevenue: number;
  totalRevenue: number;

  profit: number;
  roiPercent: number | null;
  profitMarginPercent: number | null;

  cashFlows: CashFlowPeriodResult[];
}

export interface ConceptVariant {
  id: string;
  name: string;
  description?: string;
  tep: ConceptTep;
  financialParams: FinancialParameters;
}

export interface ConceptualProject {
  id: string;
  name: string;
  location: string;
  variants: ConceptVariant[];
}