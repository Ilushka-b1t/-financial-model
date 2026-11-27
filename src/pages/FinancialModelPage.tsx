import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function FinancialModelPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Расчёт финансовой модели концепции
          </h2>
          <p className="text-sm text-slate-500">
            Заглушка раздела: здесь разместятся блоки ТЭП, финансовых
            параметров, сводных показателей и графика денежных потоков.
          </p>
        </div>
        <Badge variant="outline" className="text-slate-600">
          Этап каркаса
        </Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-slate-200 bg-white shadow-2xs">
          <CardHeader>
            <CardTitle className="text-base">
              Исходные ТЭП и финансовые параметры
            </CardTitle>
            <CardDescription>
              Площади, машино-места, стоимости строительства, цены продажи и
              доли по годам.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-sm text-slate-500">
              Форма параметров появится после подключения расчётного ядра
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-2xs">
          <CardHeader>
            <CardTitle className="text-base">
              Итоги и денежные потоки
            </CardTitle>
            <CardDescription>
              Затраты, выручка, прибыль, ROI, рентабельность продаж и график по
              годам.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-sm text-slate-500">
              Карточки показателей и график Recharts появятся на следующих этапах
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}