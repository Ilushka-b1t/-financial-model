import { useLocation, Link } from "react-router-dom";
import {
  LayoutDashboard,
  FileSpreadsheet,
  Calculator,
  Scale,
} from "lucide-react";
import { cn } from "@/lib/utils";

const PAGE_TITLES: Record<string, string> = {
  "/": "Dashboard",
  "/concept-inputs": "Исходные данные концепции",
  "/financial-model": "Финансовая модель",
  "/comparison": "Сравнение концепций",
};

const MOBILE_NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/concept-inputs", label: "ТЭП", icon: FileSpreadsheet },
  { to: "/financial-model", label: "Модель", icon: Calculator },
  { to: "/comparison", label: "Сравнение", icon: Scale },
];

export function Header() {
  const { pathname } = useLocation();
  const title = PAGE_TITLES[pathname] ?? "UrbanSketch.pro";

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-medium text-slate-400">
            Финансовое моделирование
          </p>
          <h1 className="text-base font-semibold text-slate-900 sm:text-lg">
            {title}
          </h1>
        </div>
      </div>

      {/* Компактная навигация для планшетов и мобильных экранов */}
      <nav className="flex items-center gap-1 overflow-x-auto border-t border-slate-100 px-4 py-2 lg:hidden">
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}