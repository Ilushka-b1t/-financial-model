import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileSpreadsheet,
  Calculator,
  Scale,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    to: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    to: "/concept-inputs",
    label: "Исходные данные",
    icon: FileSpreadsheet,
    end: false,
  },
  {
    to: "/financial-model",
    label: "Финансовая модель",
    icon: Calculator,
    end: false,
  },
  {
    to: "/comparison",
    label: "Сравнение концепций",
    icon: Scale,
    end: false,
  },
];

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
      <div className="flex h-16 items-center gap-2.5 border-b border-slate-200 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
          <Building2 className="h-4 w-4" />
        </div>
        <div>
          <span className="text-base font-semibold tracking-tight text-slate-900">
            UrbanSketch
          </span>
          <span className="text-base font-semibold text-blue-600">.pro</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}