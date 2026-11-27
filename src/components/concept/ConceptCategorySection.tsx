import type { ReactNode } from "react";
import type { ComponentType } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ConceptCategorySectionProps {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  iconContainerClassName?: string;
  children: ReactNode;
  className?: string;
}

export function ConceptCategorySection({
  title,
  description,
  icon: Icon,
  iconContainerClassName = "bg-blue-50 text-blue-600",
  children,
  className,
}: ConceptCategorySectionProps) {
  return (
    <Card className={cn("border-slate-200 bg-white shadow-2xs", className)}>
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
              iconContainerClassName
            )}
          >
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <CardTitle className="text-base font-semibold text-slate-900">
              {title}
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              {description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="grid gap-3 sm:grid-cols-2">{children}</div>
      </CardContent>
    </Card>
  );
}