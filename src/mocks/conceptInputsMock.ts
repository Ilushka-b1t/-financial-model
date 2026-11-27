import type { ConceptSourceData } from "@/types/concept-inputs";

export const MOCK_CONCEPT_SOURCE_DATA: ConceptSourceData[] = [
  {
    id: "concept-north-1",
    project: {
      id: "prj-north",
      name: "ЖК «Северный берег»",
      code: "URB-014",
      location: "г. Екатеринбург, ВИЗ-Правобережный",
      stage: "Концепция и ТЭП",
      developer: "UrbanSketch Development",
    },
    conceptName: "Вариант №1 — Среднеэтажная квартальная застройка",
    conceptSubtitle: "Сбалансированная плотность, встроенный ритейл и подземный паркинг",
    updatedAt: "18.11.2026",
    residential: {
      sellableAreaSqm: 28400,
      constructionAreaSqm: 32660,
      apartmentsCount: 540,
      estimatedResidents: 1080,
      avgApartmentAreaSqm: 52.6,
    },
    commercial: {
      sellableAreaSqm: 4200,
      constructionAreaSqm: 4830,
      unitsCount: 36,
      retailSharePercent: 75,
    },
    parking: {
      totalSpacesCount: 410,
      undergroundSpacesCount: 290,
      surfaceSpacesCount: 120,
      parkingAreaSqm: 9850,
    },
    social: {
      socialSpacesAreaSqm: 6500,
      kindergartenPlacesCount: 80,
      schoolPlacesCount: null, // Демонстрация «Не указано»
      socialObjectsCount: 2,
    },
    general: {
      totalLandAreaSqm: 24500,
      totalGfaSqm: 47340,
      buildingsCount: 6,
      maxFloorsCount: 9,
      constructionCoeff: 1.15,
    },
  },
  {
    id: "concept-north-2",
    project: {
      id: "prj-north",
      name: "ЖК «Северный берег»",
      code: "URB-014",
      location: "г. Екатеринбург, ВИЗ-Правобережный",
      stage: "Концепция и ТЭП",
      developer: "UrbanSketch Development",
    },
    conceptName: "Вариант №2 — Уплотнённая застройка с образовательным кластером",
    conceptSubtitle: "Повышенная этажность и блок начальной школы на участке",
    updatedAt: "20.11.2026",
    residential: {
      sellableAreaSqm: 36900,
      constructionAreaSqm: 42435,
      apartmentsCount: 710,
      estimatedResidents: 1420,
      avgApartmentAreaSqm: 52,
    },
    commercial: {
      sellableAreaSqm: 5800,
      constructionAreaSqm: 6670,
      unitsCount: 48,
      retailSharePercent: 65,
    },
    parking: {
      totalSpacesCount: 530,
      undergroundSpacesCount: 380,
      surfaceSpacesCount: 150,
      parkingAreaSqm: null,
    },
    social: {
      socialSpacesAreaSqm: 8200,
      kindergartenPlacesCount: 120,
      schoolPlacesCount: 250,
      socialObjectsCount: 3,
    },
    general: {
      totalLandAreaSqm: 24500,
      totalGfaSqm: undefined,
      buildingsCount: 8,
      maxFloorsCount: 16,
      constructionCoeff: 1.15,
    },
  },
];