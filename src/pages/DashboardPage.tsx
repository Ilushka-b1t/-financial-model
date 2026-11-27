import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  Layers,
  Calculator,
  TrendingUp,
  Plus,
  FileSpreadsheet,
  RotateCcw,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

type ModelStatus = "draft" | "calculating" | "approved";

interface DashboardFinancialModel {
  id: string;
  title: string;
  projectName: string;
  conceptName: string;
  updatedAt: string;
  profitRub: number;
  status: ModelStatus;
}

const INITIAL_PROJECTS_COUNT = 3;
const INITIAL_CONCEPTS_COUNT = 7;

const MOCK_MODELS: DashboardFinancialModel[] = [
  {
    id: "fm-101",
    title: "Финмодель квартала «Северный берег»",
    projectName: "ЖК Северный берег",
    conceptName: "Вариант №1 — Среднеэтажная застройка",
    updatedAt: "2026-11-18",
    profitRub: 485_000_000,
    status: "approved",
  },
  {
    id: "fm-102",
    title: "Базовый расчёт смешанной застройки",
    projectName: "ЖК Северный берег",
    conceptName: "Вариант №2 — Смешанная с коммерцией",
    updatedAt: "2026-11-16",
    profitRub: 612_400_000,
    status: "calculating",
  },
  {
    id: "fm-103",
    title: "Предварительная оценка технопарка",
    projectName: "Деловой квартал «Восток»",
    conceptName: "Концепция А — Офисы и ритейл",
    updatedAt: "2026-11-12",
    profitRub: 194_800_000,
    status: "draft",
  },
  {
    id: "fm-104",
    title: "Сценарий с подземным паркингом",
    projectName: "Эко-квартал «Парковый»",
    conceptName: "Вариант №1 — Увеличенный паркинг",
    updatedAt: "2026-11-05",
    profitRub: -32_500_000,
    status: "draft",
  },
];

const STATUS_CONFIG: Record<
  ModelStatus,
  { label: string; className: string }
> = {
  approved: {
    label: "Согласована",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  calculating: {
    label: "В расчёте",
    className: "border-blue-200 bg-blue-50 text-blue-700",
  },
  draft: {
    label: "Черновик",
    className: "border-slate-200 bg-slate-100 text-slate-700",
  },
};

function formatRub(amount: number): string {
  const formatted = new Intl.NumberFormat("ru-RU", {
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
  return `${amount < 0 ? "−" : ""}${formatted} ₽`;
}

function formatDateRu(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}.${month}.${year}`;
}

export function DashboardPage() {
  const navigate = useNavigate();
  const [models, setModels] = useState<DashboardFinancialModel[]>(MOCK_MODELS);

  const totalProfitRub = models.reduce((acc, item) => acc + item.profitRub, 0);

  const handleOpenModel = (modelId: string) => {
    navigate("/financial-model", { state: { selectedModelId: modelId } });
  };

  const handleCreateModel = () => {
    navigate("/financial-model", { state: { mode: "create" } });
  };

  return (
    <div className="space-y-6">
      {/* 1. Заголовок страницы и основное действие */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Dashboard
          </h2>
          <p className="text-sm text-slate-500">
            Сводка по проектам, вариантам концепций и финансовым моделям
            застройки.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {models.length > 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setModels([])}
              className="text-slate-600 hover:text-slate-900"
            >
              Очистить список
            </Button>
          )}
          <Button
            type="button"
            onClick={handleCreateModel}
            className="bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            <Plus className="mr-2 h-4 w-4" />
            Создать финансовую модель
          </Button>
        </div>
      </div>

      {/* 3. Карточки статистики */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="border-slate-200 bg-white shadow-2xs transition-colors hover:border-slate-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription className="text-xs font-medium text-slate-500">
              Количество проектов
            </CardDescription>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Building2 className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold tabular-nums text-slate-900">
              {INITIAL_PROJECTS_COUNT}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Активных концептуальных проектов
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-2xs transition-colors hover:border-slate-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription className="text-xs font-medium text-slate-500">
              Количество концепций
            </CardDescription>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Layers className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold tabular-nums text-slate-900">
              {INITIAL_CONCEPTS_COUNT}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Вариантов ТЭП и застройки
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-2xs transition-colors hover:border-slate-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription className="text-xs font-medium text-slate-500">
              Финансовые модели
            </CardDescription>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <Calculator className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold tabular-nums text-slate-900">
              {models.length}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Доступно в текущем списке
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-2xs transition-colors hover:border-slate-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription className="text-xs font-medium text-slate-500">
              Суммарная расчётная прибыль
            </CardDescription>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div
              className={cn(
                "text-xl font-semibold tabular-nums sm:text-2xl",
                totalProfitRub > 0
                  ? "text-emerald-700"
                  : totalProfitRub < 0
                    ? "text-rose-600"
                    : "text-slate-900"
              )}
            >
              {formatRub(totalProfitRub)}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              По всем моделям в таблице
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 4 & 7. Таблица последних финансовых моделей или состояние пустого списка */}
      <Card className="border-slate-200 bg-white shadow-2xs">
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="text-base font-semibold text-slate-900 sm:text-lg">
            Последние финансовые модели
          </CardTitle>
          <CardDescription>
            Нажмите на строку, чтобы открыть модель и перейти к параметрам и
            расчёту.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
          {models.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                <FileSpreadsheet className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                Финансовых моделей пока нет
              </h3>
              <p className="mt-1 max-w-md text-sm text-slate-500">
                Создайте первую финансовую модель на основе выбранного проекта и
                концепции, чтобы оценить затраты, выручку и прибыль.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <Button
                  type="button"
                  onClick={handleCreateModel}
                  className="bg-blue-600 text-white hover:bg-blue-700"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Создать финансовую модель
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setModels(MOCK_MODELS)}
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Загрузить mock-примеры
                </Button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50/80 hover:bg-slate-50/80">
                    <TableHead className="pl-6">Название</TableHead>
                    <TableHead>Проект</TableHead>
                    <TableHead>Концепция</TableHead>
                    <TableHead>Дата изменения</TableHead>
                    <TableHead className="text-right">Прибыль</TableHead>
                    <TableHead className="pr-6 text-right">Статус</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {models.map((model) => {
                    const statusMeta = STATUS_CONFIG[model.status];
                    return (
                      <TableRow
                        key={model.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleOpenModel(model.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleOpenModel(model.id);
                          }
                        }}
                        className="group cursor-pointer transition-colors hover:bg-blue-50/40 focus-visible:bg-blue-50/50 focus-visible:outline-none"
                      >
                        <TableCell className="pl-6 font-medium text-slate-900 group-hover:text-blue-700 transition-colors">
                          {model.title}
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {model.projectName}
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {model.conceptName}
                        </TableCell>
                        <TableCell className="tabular-nums text-slate-500">
                          {formatDateRu(model.updatedAt)}
                        </TableCell>
                        <TableCell
                          className={cn(
                            "text-right font-medium tabular-nums",
                            model.profitRub > 0
                              ? "text-emerald-700"
                              : model.profitRub < 0
                                ? "text-rose-600"
                                : "text-slate-700"
                          )}
                        >
                          {formatRub(model.profitRub)}
                        </TableCell>
                        <TableCell className="pr-6 text-right">
                          <Badge
                            variant="outline"
                            className={cn("font-medium", statusMeta.className)}
                          >
                            {statusMeta.label}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}