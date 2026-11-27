import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export function ComparisonPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Сравнение вариантов застройки
          </h2>
          <p className="text-sm text-slate-500">
            Заглушка таблицы сравнения нескольких концепций по ТЭП и ключевым
            финансовым метрикам.
          </p>
        </div>
        <Badge variant="outline" className="text-slate-600">
          Этап каркаса
        </Badge>
      </div>

      <Card className="border-slate-200 bg-white shadow-2xs">
        <CardHeader>
          <CardTitle className="text-base">Сравнительная таблица</CardTitle>
          <CardDescription>
            Пример структуры таблицы для сопоставления вариантов концепции.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Показатель</TableHead>
                  <TableHead className="text-right">Концепция №1</TableHead>
                  <TableHead className="text-right">Концепция №2</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium text-slate-700">
                    Жилая площадь, м²
                  </TableCell>
                  <TableCell className="text-right text-slate-500">—</TableCell>
                  <TableCell className="text-right text-slate-500">—</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-slate-700">
                    Коммерческая площадь, м²
                  </TableCell>
                  <TableCell className="text-right text-slate-500">—</TableCell>
                  <TableCell className="text-right text-slate-500">—</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium text-slate-700">
                    Прибыль / ROI
                  </TableCell>
                  <TableCell className="text-right text-slate-500">—</TableCell>
                  <TableCell className="text-right text-slate-500">—</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}