import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Home,
  Store,
  CarFront,
  Trees,
  SlidersHorizontal,
  Pencil,
  Check,
  RotateCcw,
  ArrowRight,
  MapPin,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MOCK_CONCEPT_SOURCE_DATA } from "@/mocks/conceptInputsMock";
import type { ConceptSourceData, NullableNumber } from "@/types/concept-inputs";
import { TepSummaryCard } from "@/components/concept/TepSummaryCard";
import { ConceptCategorySection } from "@/components/concept/ConceptCategorySection";
import { EditableNumericField } from "@/components/concept/EditableNumericField";

function cloneConcepts(items: ConceptSourceData[]): ConceptSourceData[] {
  return items.map((item) => ({
    ...item,
    project: { ...item.project },
    residential: { ...item.residential },
    commercial: { ...item.commercial },
    parking: { ...item.parking },
    social: { ...item.social },
    general: { ...item.general },
  }));
}

export function ConceptInputsPage() {
  const [concepts, setConcepts] = useState<ConceptSourceData[]>(() =>
    cloneConcepts(MOCK_CONCEPT_SOURCE_DATA)
  );
  const [selectedId, setSelectedId] = useState<string>(
    MOCK_CONCEPT_SOURCE_DATA[0]?.id ?? ""
  );
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const activeConcept = useMemo(
    () => concepts.find((c) => c.id === selectedId) ?? concepts[0],
    [concepts, selectedId]
  );

  if (!activeConcept) {
    return null;
  }

  const updateSectionField = <
    SectionKey extends keyof Pick<
      ConceptSourceData,
      "residential" | "commercial" | "parking" | "social" | "general"
    >,
    FieldKey extends keyof ConceptSourceData[SectionKey],
  >(
    section: SectionKey,
    field: FieldKey,
    value: NullableNumber
  ) => {
    setConcepts((prev) =>
      prev.map((item) => {
        if (item.id !== activeConcept.id) return item;
        return {
          ...item,
          [section]: {
            ...item[section],
            [field]: value,
          },
        };
      })
    );
  };

  const handleResetConcept = () => {
    const initial = MOCK_CONCEPT_SOURCE_DATA.find(
      (item) => item.id === activeConcept.id
    );
    if (!initial) return;
    setConcepts((prev) =>
      prev.map((item) =>
        item.id === activeConcept.id ? cloneConcepts([initial])[0] : item
      )
    );
  };

  const totalSellableAreaSqm =
    activeConcept.residential.sellableAreaSqm === null ||
    activeConcept.residential.sellableAreaSqm === undefined ||
    activeConcept.commercial.sellableAreaSqm === null ||
    activeConcept.commercial.sellableAreaSqm === undefined
      ? (activeConcept.residential.sellableAreaSqm ?? null) !== null ||
        (activeConcept.commercial.sellableAreaSqm ?? null) !== null
        ? (activeConcept.residential.sellableAreaSqm ?? 0) +
          (activeConcept.commercial.sellableAreaSqm ?? 0)
        : null
      : activeConcept.residential.sellableAreaSqm +
        activeConcept.commercial.sellableAreaSqm;

  return (
    <div className="space-y-6">
      {/* 1 & 2. Информация о проекте и выбор концепции */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-start">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="border-blue-200 bg-blue-50 text-blue-700"
              >
                Проект: {activeConcept.project.name}
              </Badge>
              <Badge variant="outline" className="text-slate-600">
                Код {activeConcept.project.code}
              </Badge>
              <Badge variant="outline" className="text-slate-600">
                {activeConcept.project.stage}
              </Badge>
            </div>

            <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              {activeConcept.conceptName}
            </h2>

            {activeConcept.conceptSubtitle && (
              <p className="text-sm text-slate-500">
                {activeConcept.conceptSubtitle}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {activeConcept.project.location}
              </span>
              {activeConcept.project.developer && (
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-slate-400" />
                  {activeConcept.project.developer}
                </span>
              )}
              <span>Обновлено: {activeConcept.updatedAt}</span>
            </div>
          </div>

        {/* Управление концепцией и режимом редактирования */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:justify-end">
            <div className="w-full min-w-0 sm:w-72">
              <Select
                value={activeConcept.id}
                onValueChange={(val) => {
                  setSelectedId(val);
                  setIsEditing(false);
                }}
              >
                <SelectTrigger className="h-9 w-full bg-white">
                  <span className="truncate">
                    <SelectValue placeholder="Выберите концепцию" />
                  </span>
                </SelectTrigger>
                <SelectContent>
                  {concepts.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.conceptName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {isEditing && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleResetConcept}
                className="h-9 text-slate-600"
              >
                <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                Сбросить
              </Button>
            )}

            <Button
              type="button"
              variant={isEditing ? "default" : "outline"}
              size="sm"
              onClick={() => setIsEditing((prev) => !prev)}
              className={
                isEditing
                  ? "h-9 bg-emerald-600 text-white hover:bg-emerald-700"
                  : "h-9 border-slate-300 text-slate-700 hover:bg-slate-50"
              }
            >
              {isEditing ? (
                <>
                  <Check className="mr-1.5 h-4 w-4" />
                  Готово
                </>
              ) : (
                <>
                  <Pencil className="mr-1.5 h-3.5 w-3.5" />
                  Редактировать ТЭП
                </>
              )}
            </Button>

            <Button
              asChild
              size="sm"
              className="h-9 bg-blue-600 text-white hover:bg-blue-700"
            >
              <Link to="/financial-model">
                К финмодели
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* 3. Основные ТЭП концепции в виде карточек */}
        <div className="pt-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Основные ТЭП концепции
            </h3>
            <span className="text-xs text-slate-500">
              {isEditing
                ? "Режим редактирования: очистите поле для статуса «Не указано»"
                : "Режим просмотра"}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <TepSummaryCard
              title="Продажная площадь (жильё + комм.)"
              value={totalSellableAreaSqm}
              unit="м²"
              icon={Layers}
              hint="Суммарная площадь реализации"
            />
            <TepSummaryCard
              title="Квартиры и лоты"
              value={activeConcept.residential.apartmentsCount}
              unit="шт."
              icon={Home}
              hint="Жилая недвижимость"
            />
            <TepSummaryCard
              title="Машино-места"
              value={activeConcept.parking.totalSpacesCount}
              unit="шт."
              icon={CarFront}
              hint="Всего по концепции"
            />
            <TepSummaryCard
              title="Здания в концепции"
              value={activeConcept.general.buildingsCount}
              unit="шт."
              icon={Building2}
              hint="Объекты капитального строительства"
            />
          </div>
        </div>
      </div>

      {/* 4. Отдельные блоки по категориям */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Жилая недвижимость */}
        <ConceptCategorySection
          title="Жилая недвижимость"
          description="Площади, количество квартир и расчётная численность жителей"
          icon={Home}
          iconContainerClassName="bg-blue-50 text-blue-600"
        >
          <EditableNumericField
            id="res-sellable"
            label="Полезная / продажная площадь"
            value={activeConcept.residential.sellableAreaSqm}
            unit="м²"
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("residential", "sellableAreaSqm", v)
            }
          />
          <EditableNumericField
            id="res-construction"
            label="Строительная площадь жилья"
            value={activeConcept.residential.constructionAreaSqm}
            unit="м²"
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("residential", "constructionAreaSqm", v)
            }
          />
          <EditableNumericField
            id="res-apartments"
            label="Количество квартир"
            value={activeConcept.residential.apartmentsCount}
            unit="шт."
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("residential", "apartmentsCount", v)
            }
          />
          <EditableNumericField
            id="res-residents"
            label="Количество жителей"
            value={activeConcept.residential.estimatedResidents}
            unit="чел."
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("residential", "estimatedResidents", v)
            }
          />
        </ConceptCategorySection>

        {/* Коммерческая недвижимость */}
        <ConceptCategorySection
          title="Коммерческая недвижимость"
          description="Коммерческие площади и количество объектов реализации"
          icon={Store}
          iconContainerClassName="bg-indigo-50 text-indigo-600"
        >
          <EditableNumericField
            id="com-sellable"
            label="Площадь коммерческих помещений"
            value={activeConcept.commercial.sellableAreaSqm}
            unit="м²"
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("commercial", "sellableAreaSqm", v)
            }
          />
          <EditableNumericField
            id="com-construction"
            label="Строительная площадь коммерции"
            value={activeConcept.commercial.constructionAreaSqm}
            unit="м²"
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("commercial", "constructionAreaSqm", v)
            }
          />
          <EditableNumericField
            id="com-units"
            label="Количество коммерческих лотов"
            value={activeConcept.commercial.unitsCount}
            unit="шт."
            isEditing={isEditing}
            onChange={(v) => updateSectionField("commercial", "unitsCount", v)}
          />
          <EditableNumericField
            id="com-retail-share"
            label="Доля торговых площадей"
            value={activeConcept.commercial.retailSharePercent}
            unit="%"
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("commercial", "retailSharePercent", v)
            }
          />
        </ConceptCategorySection>

        {/* Парковки */}
        <ConceptCategorySection
          title="Парковки"
          description="Машино-места по типам размещения и площадь паркинга"
          icon={CarFront}
          iconContainerClassName="bg-slate-100 text-slate-700"
        >
          <EditableNumericField
            id="park-total"
            label="Всего машино-мест"
            value={activeConcept.parking.totalSpacesCount}
            unit="шт."
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("parking", "totalSpacesCount", v)
            }
          />
          <EditableNumericField
            id="park-underground"
            label="Подземный паркинг"
            value={activeConcept.parking.undergroundSpacesCount}
            unit="шт."
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("parking", "undergroundSpacesCount", v)
            }
          />
          <EditableNumericField
            id="park-surface"
            label="Наземные машино-места"
            value={activeConcept.parking.surfaceSpacesCount}
            unit="шт."
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("parking", "surfaceSpacesCount", v)
            }
          />
          <EditableNumericField
            id="park-area"
            label="Площадь паркинга"
            value={activeConcept.parking.parkingAreaSqm}
            unit="м²"
            isEditing={isEditing}
            onChange={(v) => updateSectionField("parking", "parkingAreaSqm", v)}
          />
        </ConceptCategorySection>

        {/* Социальная инфраструктура */}
        <ConceptCategorySection
          title="Социальная инфраструктура"
          description="Социальные площадки, места в ДОУ/СОУ и объекты инфраструктуры"
          icon={Trees}
          iconContainerClassName="bg-emerald-50 text-emerald-600"
        >
          <EditableNumericField
            id="soc-area"
            label="Площадь социальных площадок"
            value={activeConcept.social.socialSpacesAreaSqm}
            unit="м²"
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("social", "socialSpacesAreaSqm", v)
            }
          />
          <EditableNumericField
            id="soc-objects"
            label="Количество объектов соц. инфрастр."
            value={activeConcept.social.socialObjectsCount}
            unit="шт."
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("social", "socialObjectsCount", v)
            }
          />
          <EditableNumericField
            id="soc-kindergarten"
            label="Места в ДОУ"
            value={activeConcept.social.kindergartenPlacesCount}
            unit="шт."
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("social", "kindergartenPlacesCount", v)
            }
          />
          <EditableNumericField
            id="soc-school"
            label="Места в СОУ"
            value={activeConcept.social.schoolPlacesCount}
            unit="шт."
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("social", "schoolPlacesCount", v)
            }
          />
        </ConceptCategorySection>

        {/* Общие показатели */}
        <ConceptCategorySection
          title="Общие показатели"
          description="Параметры участка, суммарная площадь, здания и этажность"
          icon={SlidersHorizontal}
          iconContainerClassName="bg-amber-50 text-amber-700"
          className="lg:col-span-2"
        >
          <EditableNumericField
            id="gen-land"
            label="Площадь участка"
            value={activeConcept.general.totalLandAreaSqm}
            unit="м²"
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("general", "totalLandAreaSqm", v)
            }
          />
          <EditableNumericField
            id="gen-gfa"
            label="Суммарная площадь застройки"
            value={activeConcept.general.totalGfaSqm}
            unit="м²"
            isEditing={isEditing}
            onChange={(v) => updateSectionField("general", "totalGfaSqm", v)}
          />
          <EditableNumericField
            id="gen-buildings"
            label="Количество зданий"
            value={activeConcept.general.buildingsCount}
            unit="шт."
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("general", "buildingsCount", v)
            }
          />
          <EditableNumericField
            id="gen-floors"
            label="Максимальная этажность"
            value={activeConcept.general.maxFloorsCount}
            unit="эт."
            isEditing={isEditing}
            onChange={(v) =>
              updateSectionField("general", "maxFloorsCount", v)
            }
          />
        </ConceptCategorySection>
      </div>
    </div>
  );
}