export type NullableNumber = number | null | undefined;

export interface ProjectInfo {
  id: string;
  name: string;
  code: string;
  location: string;
  stage: string;
  developer?: string | null;
}

export interface ResidentialMetrics {
  sellableAreaSqm: NullableNumber;       
  constructionAreaSqm: NullableNumber;  
  apartmentsCount: NullableNumber;       
  estimatedResidents: NullableNumber;   
  avgApartmentAreaSqm?: NullableNumber; 
}

export interface CommercialMetrics {
  sellableAreaSqm: NullableNumber;      
  constructionAreaSqm: NullableNumber;   
  unitsCount: NullableNumber;            
  retailSharePercent?: NullableNumber;  
}

export interface ParkingMetrics {
  totalSpacesCount: NullableNumber;    
  undergroundSpacesCount: NullableNumber;
  surfaceSpacesCount: NullableNumber;   
  parkingAreaSqm?: NullableNumber;      
}

export interface SocialInfrastructureMetrics {
  socialSpacesAreaSqm: NullableNumber;  
  kindergartenPlacesCount: NullableNumber;
  schoolPlacesCount: NullableNumber;     
  socialObjectsCount: NullableNumber;    
}

export interface GeneralConceptMetrics {
  totalLandAreaSqm: NullableNumber;     
  totalGfaSqm: NullableNumber;         
  buildingsCount: NullableNumber;        
  maxFloorsCount: NullableNumber;       
  constructionCoeff?: NullableNumber;    
}

export interface ConceptSourceData {
  id: string;
  project: ProjectInfo;
  conceptName: string;
  conceptSubtitle?: string | null;
  updatedAt: string;
  residential: ResidentialMetrics;
  commercial: CommercialMetrics;
  parking: ParkingMetrics;
  social: SocialInfrastructureMetrics;
  general: GeneralConceptMetrics;
}